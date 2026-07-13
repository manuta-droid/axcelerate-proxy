const express = require('express');
const cors = require('cors');
const fetch = require('node-fetch');

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3000;

// Proxy endpoint for course instance search
app.post('/api/course/instance/search', async (req, res) => {
  try {
    const { subdomain, wstoken, apitoken, startDate_min, startDate_max } = req.body;

    if (!subdomain || !wstoken || !apitoken) {
      return res.status(400).json({ error: 'Missing subdomain, wstoken, or apitoken' });
    }

    const url = `https://${subdomain}.app.axcelerate.com/api/course/instance/search?type=w&startDate_min=${startDate_min}&startDate_max=${startDate_max}`;

    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'wstoken': wstoken,
        'apitoken': apitoken
      }
    });

    const data = await response.json();
    res.json(data);
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Proxy endpoint for getting students
app.post('/api/report/run', async (req, res) => {
  try {
    const { subdomain, wstoken, apitoken, filterFields, viewFields } = req.body;

    if (!subdomain || !wstoken || !apitoken) {
      return res.status(400).json({ error: 'Missing subdomain, wstoken, or apitoken' });
    }

    const url = `https://${subdomain}.app.axcelerate.com/api/report/run/?reportReference=workshopBookings&selectedFilterFields=${encodeURIComponent(filterFields)}&selectedViewFields=${encodeURIComponent(viewFields)}`;

    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'wstoken': wstoken,
        'apitoken': apitoken
      }
    });

    const data = await response.json();
    res.json(data);
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Proxy endpoint for attendance submission
app.post('/api/course/instance/attendance', async (req, res) => {
  try {
    const { subdomain, wstoken, apitoken, instanceID, type, contactID, attended, date } = req.body;

    if (!subdomain || !wstoken || !apitoken) {
      return res.status(400).json({ error: 'Missing subdomain, wstoken, or apitoken' });
    }

    const url = `https://${subdomain}.app.axcelerate.com/api/course/instance/attendance`;

    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'wstoken': wstoken,
        'apitoken': apitoken
      },
      body: JSON.stringify({
        instanceID,
        type,
        contactID,
        attended,
        date
      })
    });

    const data = await response.json();
    res.json(data);
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Proxy endpoint for file upload
app.post('/api/contact/portfolio/file', async (req, res) => {
  try {
    const { subdomain, wstoken, apitoken, contactID, portfolioID, addFile, addFileFolder } = req.body;

    if (!subdomain || !wstoken || !apitoken) {
      return res.status(400).json({ error: 'Missing subdomain, wstoken, or apitoken' });
    }

    const url = `https://${subdomain}.app.axcelerate.com/api/contact/portfolio/file?contactID=${contactID}&portfolioID=${portfolioID}&addFile=${encodeURIComponent(addFile)}&addFileFolder=${addFileFolder}`;

    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'wstoken': wstoken,
        'apitoken': apitoken
      }
    });

    const data = await response.json();
    res.json(data);
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.listen(PORT, () => {
  console.log(`Proxy server running on port ${PORT}`);
});
