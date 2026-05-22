const { contextBridge } = require('electron');
const fs = require('fs/promises');
const path = require('path');

contextBridge.exposeInMainWorld('clockApp', {
  async loadTimeZones() {
    const filePath = path.join(__dirname, '..', 'assets', 'data', 'time-zones-data.json');
    const raw = await fs.readFile(filePath, 'utf8');
    return JSON.parse(raw);
  }
});
