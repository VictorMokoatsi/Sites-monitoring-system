document.querySelector('.dropdown-btn').addEventListener('click', () => {
  const dropdown = document.querySelectorAll('.dropdown')[0];
  dropdown.style.display = dropdown.style.display === 'block' ? 'none' : 'block';
});

const siteStats = {
  Gauteng: { online: 70, offline: 30 },
  Limpopo: { online: 80, offline: 20 },
  KZN: { online: 60, offline: 40 },
  'Western Cape': { online: 90, offline: 10 }
};

window.onload = () => {
  const container = document.getElementById('progressBars');

  for (const province in siteStats) {
    const wrapper = document.createElement('div');
    wrapper.style.marginBottom = '16px';

    const title = document.createElement('div');
    title.textContent = province;
    title.style.marginBottom = '6px';
    title.style.fontWeight = 'bold';

    const barWrapper = document.createElement('div');
    barWrapper.style.height = '20px';
    barWrapper.style.background = '#f0f0f0';
    barWrapper.style.borderRadius = '5px';
    barWrapper.style.display = 'flex';
    barWrapper.style.overflow = 'hidden';
    barWrapper.style.boxShadow = 'inset 0 1px 3px rgba(0,0,0,0.2)';

    const onlineBar = document.createElement('div');
    onlineBar.style.width = siteStats[province].online + '%';
    onlineBar.style.backgroundColor = '#28a745'; // green
    onlineBar.style.transition = 'width 2s';

    const offlineBar = document.createElement('div');
    offlineBar.style.width = siteStats[province].offline + '%';
    offlineBar.style.backgroundColor = '#dc3545'; // red
    offlineBar.style.transition = 'width 2s';

    barWrapper.appendChild(onlineBar);
    barWrapper.appendChild(offlineBar);
    wrapper.appendChild(title);
    wrapper.appendChild(barWrapper);
    container.appendChild(wrapper);
  }
};
