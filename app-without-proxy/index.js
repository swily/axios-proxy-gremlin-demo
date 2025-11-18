const express = require('express');
const axios = require('axios');

const app = express();
const port = process.env.PORT || 3000;

app.get('/test', async (req, res) => {
  try {
    console.log('app-without-proxy: Axios WITHOUT explicit proxy config');
    console.log('HTTP_PROXY:', process.env.HTTP_PROXY);
    console.log('HTTPS_PROXY:', process.env.HTTPS_PROXY);

    const response = await axios.get('https://httpbin.org/get');

    res.json({
      app: 'without-proxy',
      status: 'success',
      note: 'Axios had NO code-level proxy config',
      data_url: response.data.url
    });
  } catch (err) {
    console.error('app-without-proxy error:', err.message);
    res.status(500).json({
      app: 'without-proxy',
      status: 'error',
      message: err.message
    });
  }
});

app.listen(port, () => {
  console.log(`app-without-proxy listening on port ${port}`);
});
