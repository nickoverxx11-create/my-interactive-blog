import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

function normalizeKey(term) {
  return term
    .toLowerCase()
    .replace(/c\+\+/g, 'cplusplus')
    .replace(/c#/g, 'csharp')
    .replace(/f#/g, 'fsharp')
    .replace(/\.net/g, 'dotnet')
    .replace(/[^a-z0-9]/g, '');
}

function addTerms(target, weight, terms) {
  terms.forEach((term) => {
    const key = normalizeKey(term);
    if (key) {
      target[key] = weight;
    }
  });
}

function addCombinations(target, weight, left, right, separator = '') {
  left.forEach((a) => {
    right.forEach((b) => {
      const combined = separator ? `${a}${separator}${b}` : `${a}${b}`;
      const key = normalizeKey(combined);
      if (key) {
        target[key] = weight;
      }
    });
  });
}

function limitEntries(source, count) {
  const entries = Object.entries(source);
  if (entries.length < count) {
    throw new Error(`Expected at least ${count} entries, found ${entries.length}`);
  }
  return Object.fromEntries(entries.slice(0, count));
}

const TARGET_COUNT = 2000;

const technology = {};
const food = {};

addTerms(technology, 1, [
  'algorithm', 'api', 'app', 'application', 'apps', 'ai', 'android', 'antivirus', 'ar', 'arduino', 'assembly',
  'async', 'automation', 'backend', 'bandwidth', 'baremetal', 'benchmark', 'binary', 'bios', 'bitcoin', 'bit',
  'blockchain', 'bluetooth', 'bootloader', 'browser', 'bug', 'byte', 'cache', 'camera', 'captcha', 'cdn',
  'cellular', 'chatbot', 'chip', 'chromebook', 'cipher', 'cloud', 'cluster', 'codec', 'compiler', 'computer',
  'container', 'cookie', 'cpu', 'crawler', 'crypto', 'cybersecurity', 'dashboard', 'database', 'datacenter',
  'datastructure', 'debugger', 'deepfake', 'desktop', 'device', 'digital', 'docker', 'domain', 'download',
  'drone', 'edgecompute', 'encryption', 'endpoint', 'ethernet', 'ethereum', 'firmware', 'firewall', 'frontend',
  'gateway', 'git', 'github', 'gpu', 'hardware', 'hashing', 'hosting', 'html', 'http', 'https', 'hypervisor',
  'ide', 'inference', 'internet', 'ios', 'iphone', 'java', 'javascript', 'kernel', 'keyboard', 'kubernetes',
  'laptop', 'latency', 'linux', 'macbook', 'macos', 'malware', 'memory', 'metadata', 'microchip', 'microservice',
  'middleware', 'monitor', 'motherboard', 'mouse', 'multicore', 'network', 'neuralnet', 'nodejs', 'nosql',
  'operatingsystem', 'packet', 'parser', 'passkey', 'password', 'patch', 'payload', 'pdf', 'pixel', 'platform',
  'plugin', 'podcast', 'port', 'processor', 'protocol', 'proxy', 'python', 'query', 'queue', 'ram', 'ransomware',
  'raspberrypi', 'react', 'repository', 'robot', 'robotics', 'router', 'runtime', 'sandbox', 'scanner', 'screen',
  'script', 'sdk', 'semiconductor', 'sensor', 'server', 'silicon', 'simulation', 'smartphone', 'software', 'sql',
  'ssh', 'stack', 'startup', 'storage', 'streaming', 'switch', 'system', 'tablet', 'tcp', 'terminal', 'testing',
  'touchscreen', 'training', 'transformer', 'typescript', 'upload', 'url', 'usb', 'userinterface', 'virtualization',
  'virus', 'visionmodel', 'vpn', 'vr', 'web', 'webcam', 'webhook', 'website', 'wifi', 'windows', 'wireless', 'xml'
]);

addTerms(technology, 0.95, [
  'accelerometer', 'adapter', 'adtech', 'airdrop', 'airplay', 'airtag', 'ajax', 'algorithmic', 'analytics',
  'androidstudio', 'antialiasing', 'antispam', 'apache', 'appstore', 'archive', 'arm64', 'artifact', 'assistant',
  'autocorrect', 'autofill', 'autosave', 'avatar', 'backbone', 'backpropagation', 'backup', 'bandpass', 'barcode',
  'baseband', 'bash', 'bigdata', 'biometrics', 'bitrate', 'blackhat', 'bluestack', 'botnet', 'breakpoint', 'broadband',
  'browserengine', 'bugfix', 'buildtool', 'bytecode', 'captcha', 'cdrom', 'celltower', 'chatgpt', 'checksum', 'chipset',
  'chromium', 'cleanroom', 'clickthrough', 'clipboard', 'clustering', 'cloudflare', 'cloudfront', 'cloudwatch', 'codecpack',
  'coder', 'coldstart', 'commandline', 'compression', 'compute', 'concurrency', 'config', 'console', 'constructor', 'containerd',
  'cookiebanner', 'coprocessor', 'coreml', 'cors', 'cryptography', 'cursor', 'cypher', 'databricks', 'dataframe', 'datalake',
  'dataset', 'datastream', 'dataviz', 'dbms', 'debug', 'decoder', 'decompiler', 'deeptech', 'defragment', 'dependency',
  'deployment', 'desktopapp', 'devops', 'diffusion', 'digitizer', 'discordbot', 'distributed', 'dns', 'docstring', 'dom',
  'dotnet', 'downtime', 'driver', 'dualsim', 'ebook', 'ecommerce', 'edgeai', 'editor', 'elasticsearch', 'emulator', 'endpointsecurity',
  'energystar', 'engineer', 'eslint', 'eventloop', 'facerecognition', 'fallback', 'faqbot', 'featureflag', 'feedreader', 'fibonacciheap',
  'filesystem', 'fintech', 'firewire', 'flask', 'flatpak', 'flowchart', 'framework', 'frontenddev', 'fullstack', 'functioncall',
  'gamedev', 'gatewayapi', 'geolocation', 'gesturecontrol', 'gitignore', 'gitlab', 'gpucompute', 'gradle', 'graphql', 'grep',
  'gzip', 'hacker', 'halving', 'handshake', 'harddisk', 'headless', 'heapmemory', 'heuristic', 'hotfix', 'hoverstate', 'htmlcanvas',
  'http2', 'http3', 'hubspot', 'hybridcloud', 'hypertext', 'iframe', 'immutable', 'indexing', 'infosec', 'infrastructure', 'initramfs',
  'inputmethod', 'inspector', 'instance', 'integrity', 'interface', 'internetofthings', 'interpreter', 'intrusion', 'iossdk', 'ipaddress'
]);

addTerms(technology, 0.9, [
  'jailbreak', 'jamstack', 'javafx', 'javabean', 'jupyter', 'keylogger', 'keypair', 'keystore', 'keyword', 'knowledgegraph',
  'kotlin', 'lambda', 'landingpage', 'langchain', 'laptopstand', 'laserprinter', 'loadbalancer', 'localfirst', 'logfile', 'login',
  'logitech', 'longpolling', 'lora', 'machinelearning', 'mainframe', 'malvertising', 'managedservice', 'markdown', 'megabyte', 'meshnetwork',
  'metaverse', 'microcontroller', 'microfrontend', 'migration', 'minecraftserver', 'minifier', 'miningrig', 'mobileapp', 'modelcard', 'modem',
  'module', 'monorepo', 'multiplayer', 'nanotech', 'navigation', 'netbook', 'netcode', 'netmask', 'networking', 'neural',
  'newsletterplatform', 'nginx', 'nlp', 'node', 'notebook', 'notification', 'nullpointer', 'oauth', 'objectstorage', 'observability',
  'ocr', 'octet', 'offlinefirst', 'onboardingflow', 'opensource', 'opticaldrive', 'optimizer', 'orchestrator', 'orm', 'osint',
  'outage', 'overflow', 'overfitting', 'package', 'pagination', 'pairprogramming', 'parallelism', 'passphrase', 'patchpanel', 'paywall',
  'peerreview', 'pentest', 'perceptron', 'peripheral', 'phishing', 'photonics', 'php', 'pipeline', 'pixelart', 'plaintext',
  'playstore', 'pluginapi', 'pointer', 'polymorphism', 'postgres', 'powerbank', 'powershell', 'preprocessor', 'previewbuild', 'privacypolicy',
  'privatekey', 'prompting', 'protobuf', 'provisioning', 'pseudocode', 'publickey', 'pullrequest', 'pushnotification', 'pwa', 'pytorch',
  'quantum', 'queueing', 'quickstart', 'racecondition', 'radar', 'radiochip', 'raidarray', 'railgun', 'realtime', 'reboot', 'recommender',
  'recoverymode', 'redteam', 'refactor', 'regression', 'reinforcementlearning', 'renderer', 'responsive', 'restapi', 'rfid', 'riscv',
  'rollback', 'rootkit', 'routerboard', 'rsa', 'ruby', 'rust', 'safemode', 'satellite', 'scalability', 'schema', 'screenshot', 'searchengine'
]);

addTerms(technology, 0.85, [
  'serverless', 'servicemesh', 'sessiontoken', 'shader', 'shellscript', 'shortcut', 'signingkey', 'siliconwafer', 'simcard', 'singlepageapp',
  'sitecore', 'slackbot', 'smartcard', 'smartglass', 'smartgrid', 'smartwatch', 'snapshot', 'socket', 'softphone', 'sourcecode',
  'spamfilter', 'speakerphone', 'specsheet', 'speechmodel', 'splitter', 'spreadsheet', 'sqlserver', 'ssd', 'ssl', 'standbymode',
  'statechart', 'staticanalysis', 'statuspage', 'steganography', 'streamdeck', 'streamprocessor', 'subnet', 'supercomputer', 'swagger', 'swarm',
  'syncengine', 'systemtray', 'tableau', 'tailwind', 'telemetry', 'teleprompter', 'tensor', 'tensorflow', 'terminalapp', 'testrunner',
  'texteditor', 'thermalpaste', 'threadpool', 'throttling', 'tokenizer', 'torch', 'touchpad', 'trackball', 'transceiver', 'transistor',
  'transportlayer', 'treeview', 'troubleshooting', 'trustedplatformmodule', 'tts', 'turingmachine', 'tutorialapp', 'twilio', 'uikit', 'ultrabook',
  'uml', 'underclock', 'unicode', 'unittest', 'unix', 'ups', 'uptime', 'usability', 'userflow', 'username',
  'validation', 'variable', 'vectorstore', 'vendorlockin', 'versioncontrol', 'videocodec', 'videoconference', 'virtualmachine', 'virtualmemory', 'visualstudio',
  'voip', 'voltmeter', 'vulnerability', 'watchos', 'watercooling', 'wavetable', 'wearable', 'webapp', 'webassembly', 'webcomponent',
  'webgl', 'webgpu', 'webrtc', 'websocket', 'whitelist', 'widget', 'windowmanager', 'wireframe', 'workstation', 'x86',
  'xcode', 'xmlhttp', 'yaml', 'yubikey', 'zeroday', 'zerotrust', 'zipfile', 'zsh'
]);

addTerms(technology, 0.75, [
  'adblocker', 'adserver', 'alertmanager', 'analogstick', 'answerengine', 'apppanel', 'approvalflow', 'archivebot', 'assetpipeline', 'audiodriver',
  'authenticator', 'autoscroll', 'autoscaler', 'backlight', 'backplane', 'benchmarking', 'bigquery', 'bitbucket', 'bluegreen', 'bookmarklet',
  'browsertab', 'buildcache', 'buzzword', 'cablemodem', 'callstack', 'captchafarm', 'capturecard', 'changelog', 'chatroom', 'checkin',
  'chipmaker', 'clickmap', 'clipboardmanager', 'codebase', 'codegen', 'codemod', 'commandpalette', 'compatibility', 'contentfilter', 'coolingfan',
  'crawlerbot', 'crosscompile', 'customdomain', 'datafabric', 'datamart', 'deeplink', 'devicefarm', 'digitalwallet', 'documentdb', 'drm',
  'edgecache', 'edithistory', 'emailclient', 'embedded', 'faceunlock', 'fanout', 'faulttolerance', 'filemanager', 'flipphone', 'floppydisk',
  'foldable', 'gameengine', 'garbagecollector', 'geofencing', 'gesture', 'glassmorphism', 'graphicscard', 'gridlayout', 'healthtech', 'headset',
  'hovermenu', 'imagepipeline', 'immersiveaudio', 'inboxzero', 'indexer', 'joystick', 'knowledgebase', 'launchpad', 'linting', 'logparser',
  'mailserver', 'megapixel', 'menubar', 'minidump', 'mockserver', 'multiboot', 'multicloud', 'multitouch', 'navdrawer', 'newsfeed',
  'nightmode', 'notch', 'objectmodel', 'offlinecache', 'onprem', 'overscan', 'packetloss', 'pagerduty', 'pairing', 'patchnote',
  'pixelratio', 'playback', 'podman', 'popupblocker', 'powermode', 'preload', 'profiling', 'progressbar', 'promptengineer', 'pushgateway',
  'readahead', 'recursion', 'redaction', 'relaynode', 'renderfarm', 'replaybuffer', 'rollbackplan', 'screensaver', 'scrollbar', 'searchindex'
]);

const techPrefixes = [
  'cloud', 'data', 'web', 'mobile', 'smart', 'cyber', 'digital', 'virtual', 'quantum', 'secure',
  'open', 'micro', 'auto', 'deep', 'edge', 'crypto', 'neural', 'meta', 'hyper', 'nano'
];

const techSuffixes = [
  'stack', 'server', 'service', 'engine', 'platform', 'system', 'network', 'storage', 'compute', 'pipeline',
  'gateway', 'console', 'cluster', 'adapter', 'protocol', 'browser', 'device', 'runtime', 'workspace', 'notebook'
];

addCombinations(technology, 0.8, techPrefixes, techSuffixes);

const techCompoundLeft = [
  'api', 'app', 'cloud', 'code', 'data', 'device', 'email', 'game', 'graph', 'image',
  'login', 'media', 'mesh', 'mobile', 'model', 'network', 'packet', 'query', 'robot', 'video'
];

const techCompoundRight = [
  'builder', 'center', 'control', 'driver', 'editor', 'engine', 'factory', 'gateway', 'hub', 'index',
  'layer', 'manager', 'monitor', 'node', 'panel', 'runner', 'scanner', 'studio', 'tracker', 'viewer'
];

addCombinations(technology, 0.78, techCompoundLeft, techCompoundRight);

const techSecondaryPrefixes = [
  'server', 'client', 'kernel', 'sensor', 'robot', 'vision', 'audio', 'video', 'search', 'model',
  'prompt', 'vector', 'stream', 'signal', 'browser', 'render', 'storage', 'compute', 'memory', 'packet'
];

const techSecondarySuffixes = [
  'array', 'board', 'bridge', 'cache', 'fabric', 'farm', 'grid', 'kit', 'mesh', 'module',
  'node', 'panel', 'shell', 'stack', 'suite', 'terminal', 'vault', 'watch', 'zone', 'lab'
];

addCombinations(technology, 0.76, techSecondaryPrefixes, techSecondarySuffixes);

const techActionLeft = [
  'auto', 'smart', 'deep', 'rapid', 'secure', 'instant', 'remote', 'wireless', 'predictive', 'adaptive',
  'scalable', 'distributed', 'portable', 'embedded', 'virtual', 'cloud', 'edge', 'modular', 'realtime', 'trusted'
];

const techActionRight = [
  'analytics', 'architecture', 'assistant', 'automation', 'compiler', 'controller', 'dashboard', 'detector', 'framework', 'gateway',
  'generator', 'inference', 'integrator', 'monitor', 'optimizer', 'processor', 'simulator', 'tracker', 'validator', 'workflow'
];

addCombinations(technology, 0.74, techActionLeft, techActionRight);

const techNounLeft = [
  'api', 'app', 'cloud', 'code', 'crypto', 'data', 'device', 'graph', 'image', 'machine',
  'model', 'network', 'prompt', 'query', 'robot', 'search', 'system', 'user', 'vector', 'web'
];

const techNounRight = [
  'agent', 'archive', 'assistant', 'builder', 'catalog', 'channel', 'connector', 'dataset', 'executor', 'factory',
  'handler', 'inspector', 'orchestrator', 'portal', 'registry', 'service', 'terminal', 'toolkit', 'workspace', 'writer'
];

addCombinations(technology, 0.72, techNounLeft, techNounRight);

addTerms(food, 1, [
  'apple', 'apricot', 'avocado', 'bacon', 'bagel', 'banana', 'barley', 'basil', 'beans', 'beef',
  'beet', 'berry', 'biscuit', 'bread', 'broccoli', 'broth', 'brownie', 'burger', 'burrito', 'butter',
  'cabbage', 'cake', 'candy', 'carrot', 'cashew', 'cauliflower', 'cereal', 'cheddar', 'cheese', 'chef',
  'cherry', 'chicken', 'chickpea', 'chili', 'chocolate', 'cinnamon', 'coconut', 'coffee', 'cookie', 'corn',
  'cracker', 'cream', 'crepe', 'croissant', 'cucumber', 'cupcake', 'curry', 'dinner', 'donut', 'dumpling',
  'egg', 'eggplant', 'enchilada', 'espresso', 'falafel', 'flour', 'food', 'fries', 'fruit', 'garlic',
  'ginger', 'gnocchi', 'grape', 'gravy', 'ham', 'hazelnut', 'herb', 'honey', 'hummus', 'icecream',
  'jam', 'juice', 'kebab', 'ketchup', 'kimchi', 'kiwi', 'lasagna', 'latte', 'lemon', 'lettuce',
  'lunch', 'mango', 'mayonnaise', 'meat', 'milk', 'mint', 'mushroom', 'mustard', 'nachos', 'noodles',
  'nutmeg', 'oatmeal', 'olive', 'omelet', 'onion', 'orange', 'pancake', 'papaya', 'parsley', 'pasta',
  'pastry', 'peach', 'peanut', 'pear', 'pepper', 'pickle', 'pie', 'pineapple', 'pistachio', 'pizza',
  'plum', 'popcorn', 'pork', 'potato', 'pretzel', 'pumpkin', 'quinoa', 'radish', 'ramen', 'raspberry',
  'recipe', 'rice', 'salad', 'salmon', 'sandwich', 'sausage', 'sesame', 'shrimp', 'smoothie', 'snack',
  'soda', 'soup', 'spinach', 'steak', 'strawberry', 'sugar', 'sushi', 'sweetcorn', 'syrup', 'taco',
  'tea', 'toast', 'tofu', 'tomato', 'tortilla', 'truffle', 'tuna', 'turkey', 'vanilla', 'vinegar',
  'waffle', 'walnut', 'water', 'watermelon', 'whiskey', 'wine', 'yogurt', 'zucchini'
]);

addTerms(food, 0.95, [
  'alfredo', 'anchovy', 'angelhair', 'anise', 'appetizer', 'artichoke', 'arugula', 'asparagus', 'baguette', 'baklava',
  'barbecue', 'biscotti', 'blackberry', 'blueberry', 'bokchoy', 'borscht', 'brisket', 'brulee', 'bruschetta', 'buttermilk',
  'calamari', 'camembert', 'cantaloupe', 'capers', 'cappuccino', 'caramel', 'cardamom', 'casserole', 'ceviche', 'chai',
  'chard', 'cheesecake', 'chive', 'chowder', 'ciabatta', 'cilantro', 'clam', 'clove', 'coleslaw', 'compote',
  'cornbread', 'couscous', 'cranberry', 'crouton', 'custard', 'daikon', 'delicacy', 'dessert', 'dill', 'edamame',
  'eclair', 'endive', 'fennel', 'flatbread', 'focaccia', 'fondue', 'frittata', 'gelato', 'gherkin', 'gouda',
  'granola', 'grapefruit', 'guacamole', 'halibut', 'halloumi', 'harissa', 'hazelnutspread', 'hoisin', 'hotpot', 'jalapeno',
  'jelly', 'jicama', 'kale', 'kombucha', 'lemongrass', 'lentil', 'licorice', 'linguine', 'lobster', 'macaron',
  'macaroni', 'mandarin', 'marinade', 'marzipan', 'meatball', 'meringue', 'milkshake', 'molasses', 'mozzarella', 'muffin',
  'muesli', 'nectarine', 'oregano', 'paella', 'pancetta', 'paprika', 'parmesan', 'parsnip', 'pavlova', 'pecan',
  'peppermint', 'persimmon', 'pho', 'pita', 'polenta', 'pomegranate', 'porridge', 'prosciutto', 'provolone', 'pudding',
  'quesadilla', 'quiche', 'ravioli', 'relish', 'ricotta', 'risotto', 'rosemary', 'saffron', 'salsa', 'sardine',
  'sauerkraut', 'scallion', 'scallop', 'shallot', 'shawarma', 'sherbet', 'sorbet', 'soybean', 'spaghetti', 'sprout',
  'strudel', 'sunflowerseed', 'tabbouleh', 'tamale', 'tangerine', 'tapioca', 'tempura', 'teriyaki', 'thyme', 'tiramisu',
  'turnip', 'udon', 'wasabi'
]);

addTerms(food, 0.9, [
  'acai', 'adzuki', 'agave', 'albacore', 'allspice', 'almond', 'amaranth', 'americano', 'anchobroth', 'angelcake',
  'arepa', 'asiago', 'aubergine', 'babka', 'babycorn', 'balsamic', 'basmati', 'bayleaf', 'beanstew', 'bechamel',
  'beignet', 'bellpepper', 'berbere', 'bibimbap', 'biryani', 'bisque', 'blondie', 'bokkeum', 'bonebroth', 'bourbon',
  'boysenberry', 'bran', 'bratwurst', 'breadstick', 'brioche', 'broccolini', 'broccolirabe', 'bulgogi', 'bulgur', 'butterscotch',
  'cacao', 'cajun', 'calzone', 'canape', 'cannellini', 'cannoli', 'caperberry', 'caprese', 'caraway', 'cassava',
  'catfish', 'chai latte', 'chapati', 'charcuterie', 'chardonnay', 'chashu', 'chia', 'chimichurri', 'chipotle', 'chutney',
  'cioppino', 'clementine', 'clafoutis', 'cobbler', 'coconutmilk', 'collards', 'congee', 'consomme', 'coriander', 'cotija',
  'courgette', 'cremini', 'creole', 'crispbread', 'cronut', 'croquette', 'curds', 'danish', 'datesyrup', 'demiglace',
  'dijon', 'dragonfruit', 'drumstick', 'dulce', 'elderberry', 'enchiladasauce', 'farfalle', 'farro', 'feta', 'filet',
  'fishcake', 'flatwhite', 'flaxseed', 'freekeh', 'frisee', 'frosting', 'garammasala', 'gazpacho', 'ghee', 'gingerbread',
  'ginseng', 'gochujang', 'gorgonzola', 'grits', 'guava', 'gyro', 'haddock', 'hashbrown', 'herbesdeprovence', 'hibiscus',
  'horchata', 'hottea', 'huckleberry', 'icing', 'idli', 'irishcoffee', 'jackfruit', 'jambalaya', 'jerky', 'juniper',
  'kefir', 'kettlecorn', 'kohlrabi', 'kumquat', 'ladyfinger', 'lardon', 'lemoncake', 'licoriceroot', 'limabean', 'limeade'
]);

addTerms(food, 0.85, [
  'loaf', 'lomein', 'lychee', 'macchiato', 'madeleine', 'mahimahi', 'malt', 'manchego', 'marjoram', 'matzo',
  'mead', 'meatloaf', 'mezze', 'milkbread', 'milkchocolate', 'minestrone', 'mocha', 'molcajete', 'monkfish', 'mooncake',
  'morel', 'mortadella', 'mueslibowl', 'mulberry', 'mungbean', 'muscovado', 'naan', 'navelorange', 'nigiri', 'nutella',
  'nutritionalyeast', 'okra', 'oleo', 'oolong', 'opah', 'orzo', 'oxtail', 'pakora', 'palakpaneer', 'panang',
  'panini', 'panko', 'papadum', 'passionfruit', 'pastrami', 'patty', 'pepitas', 'persillade', 'pickledginger', 'pilaf',
  'pinot', 'plantain', 'pluot', 'poachedegg', 'poke', 'popover', 'portobello', 'potpie', 'prawn', 'praline',
  'preserves', 'pretzelbun', 'prime rib', 'prosciuttocrudo', 'pulledpork', 'pumpkinseed', 'queso', 'quickbread', 'raita', 'ratatouille',
  'redcabbage', 'redvelvet', 'refriedbeans', 'rhubarb', 'ribeye', 'ricecake', 'rockcandy', 'romaine', 'rootbeer', 'rosewater',
  'roux', 'rubarb', 'rumpsteak', 'rye', 'sake', 'salsaverde', 'saltine', 'samosa', 'sapodilla', 'sarsaparilla',
  'satay', 'savory', 'seaweed', 'semolina', 'shortbread', 'shortcake', 'sirloin', 'skillet', 'slaw', 'sliders',
  'sloppyjoe', 'smokedsalmon', 'snickerdoodle', 'snowpea', 'sofrito', 'somen', 'sorghum', 'souffle', 'soyramen', 'spearmint',
  'springroll', 'squash', 'starfruit', 'stirfry', 'stonefruit', 'stroganoff', 'succotash', 'sunchoke', 'sundae', 'sunomono'
]);

addTerms(food, 0.8, [
  'swisschard', 'taffy', 'tagliatelle', 'tajin', 'takoyaki', 'tapenade', 'tarragon', 'teff', 'tequila', 'thickshake',
  'tilapia', 'toastie', 'tomatillo', 'tonkatsu', 'triticale', 'tuille', 'turmeric', 'vanillabean', 'vegetablestock', 'vermouth',
  'vinaigrette', 'wafer', 'wasail', 'wheatberry', 'whippedcream', 'whitepepper', 'wildrice', 'yakitori', 'yellowtail', 'yolk',
  'zaatar', 'ziti', 'applepie', 'bananabread', 'beefstew', 'berrytart', 'broccolisoup', 'butterchicken', 'carrotcake', 'cheesepizza',
  'chickencurry', 'chickennoodle', 'chocolatecake', 'coconutcurry', 'cornchowder', 'crabcake', 'eggsalad', 'fishstew', 'fruitsalad', 'garlicbread',
  'greeksalad', 'grilledcheese', 'honeycake', 'lemonpie', 'mangolassi', 'meatballsoup', 'mushroomrisotto', 'noodlebowl', 'onionsoup', 'pastasalad',
  'peachcobbler', 'peanutsauce', 'peppersteak', 'pineapplepizza', 'potatosalad', 'pumpkinpie', 'ricenoodles', 'salmonbowl', 'sausagepizza', 'shrimpfriedrice',
  'spinachdip', 'strawberrycake', 'sweetpotato', 'tomatobisque', 'tunamelt', 'vegetablecurry', 'wafflecone', 'watercress', 'zucchinibread', 'almondmilk',
  'anchovypaste', 'applecider', 'avocadotoast', 'bakedpotato', 'barbecuesauce', 'beefbroth', 'beetsalad', 'berryjam', 'breadpudding', 'buffalowings',
  'buttercookie', 'caramelcorn', 'caesarsalad', 'cheeseburger', 'chickpeasalad', 'chilisauce', 'clamchowder', 'coldbrew', 'cornbreadmuffin', 'cucumbersalad'
]);

const foodPrefixes = [
  'apple', 'banana', 'berry', 'beef', 'bread', 'cheese', 'chicken', 'chocolate', 'corn', 'fish',
  'fruit', 'garlic', 'honey', 'lemon', 'mango', 'meat', 'mushroom', 'onion', 'peanut', 'pepper',
  'potato', 'pumpkin', 'rice', 'salmon', 'shrimp', 'spinach', 'strawberry', 'sweet', 'tomato', 'vegetable'
];

const foodSuffixes = [
  'bowl', 'bread', 'broth', 'cake', 'cookie', 'crepe', 'curry', 'dip', 'dumpling', 'juice',
  'muffin', 'noodle', 'pie', 'pizza', 'salad', 'sandwich', 'sauce', 'soup', 'stew', 'taco'
];

addCombinations(food, 0.78, foodPrefixes, foodSuffixes);

const foodCompoundLeft = [
  'baked', 'crispy', 'fried', 'grilled', 'iced', 'roasted', 'salted', 'smoked', 'spicy', 'sweet'
];

const foodCompoundRight = [
  'almond', 'beef', 'broccoli', 'chicken', 'cookie', 'garlic', 'lemon', 'mushroom', 'onion', 'pepper',
  'potato', 'salmon', 'shrimp', 'strawberry', 'tomato', 'tofu', 'turkey', 'vanilla', 'vegetable', 'yogurt'
];

addCombinations(food, 0.74, foodCompoundLeft, foodCompoundRight);

const foodPrepPrefixes = [
  'apple', 'banana', 'berry', 'caramel', 'cheese', 'chicken', 'chili', 'coconut', 'garlic', 'honey',
  'lemon', 'mango', 'mushroom', 'onion', 'peanut', 'pepper', 'pumpkin', 'salmon', 'strawberry', 'tomato'
];

const foodPrepSuffixes = [
  'biscuit', 'blend', 'broil', 'broth', 'filling', 'glaze', 'gratin', 'infusion', 'marinade', 'medley',
  'mix', 'platter', 'puree', 'reduction', 'relish', 'roast', 'roll', 'skewer', 'spread', 'tart'
];

addCombinations(food, 0.76, foodPrepPrefixes, foodPrepSuffixes);

const foodStyleLeft = [
  'baked', 'buttered', 'candied', 'chilled', 'crispy', 'fermented', 'glazed', 'grilled', 'pickled', 'roasted',
  'salted', 'savory', 'seared', 'smoked', 'spiced', 'steamed', 'sweet', 'toasted', 'whipped', 'zesty'
];

const foodStyleRight = [
  'bagel', 'barley', 'beef', 'broccoli', 'cake', 'carrot', 'chicken', 'cookie', 'dumpling', 'ginger',
  'lemon', 'muffin', 'noodle', 'onion', 'pancake', 'pepper', 'potato', 'rice', 'tomato', 'yogurt'
];

addCombinations(food, 0.74, foodStyleLeft, foodStyleRight);

const foodMenuLeft = [
  'breakfast', 'brunch', 'chef', 'dessert', 'dinner', 'farmhouse', 'festival', 'garden', 'gourmet', 'harvest',
  'homestyle', 'kitchen', 'lunch', 'market', 'midnight', 'picnic', 'savory', 'seasonal', 'street', 'summer'
];

const foodMenuRight = [
  'basket', 'board', 'box', 'buffet', 'feast', 'menu', 'plate', 'platter', 'sampler', 'selection',
  'special', 'spread', 'table', 'tasting', 'tray', 'treat', 'variety', 'banquet', 'course', 'offering'
];

addCombinations(food, 0.72, foodMenuLeft, foodMenuRight);

const mixed = {
  apple: { technology: 0.9, food: 0.9 },
  blackberry: { technology: 0.8, food: 0.9 },
  byte: { technology: 0.9, food: 0.2 },
  bite: { technology: 0.1, food: 0.9 },
  chip: { technology: 0.6, food: 0.9 },
  chips: { technology: 0.6, food: 0.9 },
  cookie: { technology: 0.7, food: 0.9 },
  cookies: { technology: 0.7, food: 0.9 },
  java: { technology: 0.9, food: 0.7 },
  phishing: { technology: 0.9, food: 0.1 },
  server: { technology: 0.9, food: 0.3 },
  spam: { technology: 0.8, food: 0.8 }
};

const topicLexicon = {
  technology: limitEntries(technology, TARGET_COUNT),
  food: limitEntries(food, TARGET_COUNT),
  mixed
};

const outputPath = resolve(process.cwd(), 'src/data/topicLexicon.json');
writeFileSync(outputPath, `${JSON.stringify(topicLexicon, null, 2)}\n`);

console.log(
  JSON.stringify(
    {
      outputPath,
      technology: Object.keys(topicLexicon.technology).length,
      food: Object.keys(topicLexicon.food).length,
      mixed: Object.keys(topicLexicon.mixed).length
    },
    null,
    2
  )
);