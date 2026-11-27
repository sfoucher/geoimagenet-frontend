// Runtime configuration, loaded by index.html before the bundle.
// In a deployment nginx generates /config.js (see geoimagenet-compose).
// For `npm run dev-server`: cp config.example.js dist/config.js and edit the URLs
// (dist/ is gitignored; webpack's CleanWebpackPlugin empties it at each start, so copy it after the first build).
window.GEOSERVER_URL = 'https://example.org/geoserver';
window.GEOIMAGENET_API_URL = 'https://example.org/api/v1';
window.MAGPIE_ENDPOINT = 'https://example.org/magpie';
window.GRAPHQL_ENDPOINT = 'https://example.org/graphql';
window.ML_ENDPOINT = 'https://example.org/ml';
window.CONTACT_EMAIL = 'contact@example.org';
window.ANNOTATION_NAMESPACE = 'GeoImageNet';
window.ANNOTATION_LAYER = 'annotation';
window.THELPER_MODEL_UPLOAD_INSTRUCTIONS = 'https://thelper.readthedocs.io/en/latest/user-guide.html#export-model';
window.FRONTEND_JS_SENTRY_DSN = ''; // empty: Sentry disabled
// Mapbox public token (pk...) for the satellite base map; 'none' hides that layer.
window.MAPBOX_TOKEN = 'none';
