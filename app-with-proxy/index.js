const express = require('express');
const axios = require('axios');
const { HttpsProxyAgent } = require('https-proxy-agent');
const { HttpProxyAgent } = require('http-proxy-agent');

const app = express();
const port = process.env.PORT || 3000;

// Global Axios proxy wiring based on environment variables
if (process.env.HTTPS_PROXY) {
  axios.defaults.httpsAgent = new HttpsProxyAgent(process.env.HTTPS_PROXY);
}
if (process.env.HTTP_PROXY) {
  axios.defaults.httpAgent = new HttpProxyAgent(process.env.HTTP_PROXY);
}
axios.defaults.proxy = false; // disable Axios's own proxy handling

app.get('/test', async (req, res) => {
  try {
    console.log('app-with-proxy: Axios WITH code-level proxy config');
    console.log('HTTP_PROXY:', process.env.HTTP_PROXY);
    console.log('HTTPS_PROXY:', process.env.HTTPS_PROXY);

    const response = await axios.get('https://httpbin.org/get');

    res.json({
      app: 'with-proxy',
      status: 'success',
      note: 'Axios had code-level proxy wiring via *-proxy-agent',
      data_url: response.data.url
    });
  } catch (err) {
    console.error('app-with-proxy error:', err.message);
    res.status(500).json({
      app: 'with-proxy',
      status: 'error',
      message: err.message
    });
  }
});

app.listen(port, () => {
  console.log(`app-with-proxy listening on port ${port}`);
});
