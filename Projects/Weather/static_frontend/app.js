const API_BASE = 'http://localhost:8000/api';

async function getWeather(city){
  const res = await fetch(`${API_BASE}/weather?city=${encodeURIComponent(city)}`);
  if(!res.ok) throw new Error(await res.text());
  return res.json();
}

async function addFavorite(city){
  const res = await fetch(`${API_BASE}/favorites`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ city })
  });
  if(!res.ok) throw new Error(await res.text());
  return res.json();
}

async function listFavorites(){
  const res = await fetch(`${API_BASE}/favorites`);
  if(!res.ok) throw new Error(await res.text());
  return res.json();
}

async function removeFavorite(id){
  const res = await fetch(`${API_BASE}/favorites/${id}`, { method: 'DELETE' });
  if(!res.ok && res.status !== 204) throw new Error(await res.text());
}

function renderWeather(data){
  const el = document.getElementById('weather');
  if(!data) { el.innerHTML = ''; return; }
  el.innerHTML = `
    <h4>${data.name} — ${data.sys?.country || ''}</h4>
    <p>Temperature: ${data.main?.temp ?? 'N/A'} °C</p>
    <p>Weather: ${data.weather?.[0]?.description ?? 'N/A'}</p>
    <button id="saveFav">Save to favorites</button>
  `;
  document.getElementById('saveFav').addEventListener('click', async ()=>{
    try{
      await addFavorite(data.name);
      await loadFavorites();
      alert('Saved');
    }catch(e){ alert('Failed to save: '+e.message); }
  });
}

async function loadFavorites(){
  try{
    const favs = await listFavorites();
    const ul = document.getElementById('favoritesList');
    ul.innerHTML = '';
    favs.forEach(f=>{
      const li = document.createElement('li');
      li.textContent = f.city + ' ';
      const btn = document.createElement('button');
      btn.textContent = 'Remove';
      btn.addEventListener('click', async ()=>{
        try{ await removeFavorite(f.id); await loadFavorites(); }catch(e){ alert('Remove failed: '+e.message); }
      });
      li.appendChild(btn);
      ul.appendChild(li);
    });
  }catch(e){ console.error(e); }
}

document.getElementById('searchBtn').addEventListener('click', async ()=>{
  const city = document.getElementById('cityInput').value.trim();
  if(!city) return alert('Enter a city');
  try{ const w = await getWeather(city); renderWeather(w); }catch(e){ alert('Weather fetch failed: '+e.message); }
});

document.getElementById('locBtn').addEventListener('click', async ()=>{
  if(!navigator.geolocation) return alert('Geolocation not supported');
  navigator.geolocation.getCurrentPosition(async (pos)=>{
    try{
      const w = await getWeatherByCoords(pos.coords.latitude, pos.coords.longitude);
      renderWeather(w);
    }catch(e){ alert('Weather fetch failed: '+e.message); }
  }, (err)=>{ alert('Unable to get location: '+err.message); }, { timeout: 10000 });
});

window.addEventListener('load', ()=>{
  loadFavorites();
});
