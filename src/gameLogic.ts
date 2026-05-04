import type { Difficulty, DifficultyConfig, GameMode, ModeConfig } from './types';

// --- Word Banks ---
const SHORT_WORDS = [
  'ace', 'ape', 'arc', 'are', 'bad', 'bag', 'ban', 'bar', 'bat', 'bed',
  'big', 'bin', 'bit', 'bog', 'box', 'bug', 'bun', 'bus', 'cab', 'can',
  'cap', 'car', 'cat', 'cob', 'cod', 'cog', 'cop', 'cot', 'cub', 'cup',
  'cut', 'dab', 'dam', 'den', 'dew', 'did', 'dig', 'dim', 'dip', 'dog',
  'dot', 'dry', 'dub', 'dug', 'dun', 'ear', 'eat', 'egg', 'ego', 'elf',
  'elm', 'end', 'era', 'eve', 'eye', 'fad', 'fan', 'far', 'fat', 'fed',
  'fee', 'fen', 'few', 'fig', 'fin', 'fit', 'fix', 'fly', 'fog', 'for',
  'fox', 'fry', 'fun', 'fur', 'gag', 'gap', 'gas', 'gel', 'gem', 'get',
  'gin', 'gnu', 'god', 'gum', 'gun', 'gut', 'had', 'ham', 'has', 'hat',
  'hay', 'hem', 'hen', 'her', 'hid', 'him', 'hip', 'his', 'hit', 'hob',
  'hog', 'hop', 'hot', 'hub', 'hug', 'hum', 'hut', 'ice', 'ill', 'ink',
  'inn', 'ion', 'ire', 'ivy', 'jab', 'jam', 'jar', 'jaw', 'jet', 'jig',
  'job', 'jog', 'joy', 'jug', 'jut', 'keg', 'key', 'kid', 'kin', 'kit',
  'lab', 'lag', 'lap', 'law', 'lax', 'lay', 'lea', 'led', 'leg', 'let',
  'lid', 'lip', 'lit', 'log', 'lot', 'low', 'lug', 'mad', 'map', 'mat',
  'men', 'met', 'mid', 'mob', 'mod', 'mop', 'mud', 'mug', 'nab', 'nap',
  'nod', 'nor', 'not', 'now', 'nun', 'nut', 'oak', 'oar', 'odd', 'old',
  'one', 'opt', 'orb', 'our', 'out', 'owe', 'owl', 'pad', 'pan', 'paw',
  'pay', 'pea', 'peg', 'pen', 'pet', 'pie', 'pig', 'pin', 'pit', 'pod',
  'pop', 'pot', 'pun', 'pup', 'pus', 'put', 'rag', 'ram', 'ran', 'rap',
  'rat', 'raw', 'ray', 'red', 'ref', 'rep', 'rid', 'rig', 'rim', 'rip',
  'rob', 'rod', 'rot', 'rub', 'rug', 'rum', 'run', 'rut', 'sad', 'sag',
  'sap', 'sat', 'saw', 'say', 'set', 'sew', 'shy', 'sin', 'sip', 'sit',
  'six', 'ski', 'sky', 'sly', 'sob', 'sod', 'son', 'sow', 'soy', 'spa',
  'spy', 'sub', 'sum', 'sun', 'tab', 'tag', 'tan', 'tap', 'tar', 'tax',
  'ten', 'the', 'thy', 'tie', 'tin', 'tip', 'toe', 'ton', 'too', 'top',
  'toy', 'try', 'tub', 'tug', 'two', 'urn', 'van', 'vat', 'via', 'vim',
  'vow', 'war', 'was', 'wax', 'web', 'wed', 'wet', 'who', 'why', 'wig',
  'win', 'wit', 'woe', 'won', 'woo', 'yam', 'yap', 'yew', 'you', 'yup',
  'zap', 'zit', 'zoo',
];

const MEDIUM_WORDS = [
  'able', 'acid', 'aged', 'also', 'area', 'army', 'away', 'baby', 'back',
  'ball', 'band', 'bank', 'base', 'bath', 'bear', 'beat', 'been', 'bell',
  'bend', 'best', 'bill', 'bird', 'bite', 'blow', 'blue', 'boat', 'body',
  'bold', 'bond', 'bone', 'book', 'boom', 'boot', 'bore', 'born', 'both',
  'bowl', 'bulk', 'burn', 'cage', 'cake', 'call', 'calm', 'came', 'camp',
  'card', 'care', 'case', 'cash', 'cast', 'cave', 'cell', 'cent', 'chat',
  'chip', 'chop', 'city', 'clap', 'clay', 'clip', 'club', 'clue', 'coal',
  'coat', 'code', 'coil', 'cold', 'come', 'cone', 'cook', 'cool', 'cope',
  'copy', 'cord', 'core', 'cost', 'coup', 'crew', 'crop', 'cube', 'cure',
  'curl', 'damp', 'dark', 'dart', 'data', 'date', 'dawn', 'days', 'dead',
  'deal', 'dear', 'deck', 'deep', 'deer', 'desk', 'diet', 'dirt', 'disk',
  'dome', 'done', 'door', 'dose', 'down', 'draw', 'drop', 'drum', 'dual',
  'dull', 'dump', 'dusk', 'dust', 'duty', 'each', 'earl', 'earn', 'ease',
  'east', 'edge', 'edit', 'else', 'emit', 'even', 'ever', 'evil', 'exam',
  'exit', 'face', 'fact', 'fail', 'fair', 'fake', 'fall', 'fame', 'farm',
  'fast', 'fate', 'fear', 'feat', 'feel', 'feet', 'fell', 'felt', 'fend',
  'file', 'fill', 'film', 'find', 'fire', 'firm', 'fish', 'fist', 'five',
  'flag', 'flat', 'flew', 'flip', 'flow', 'foam', 'fold', 'folk', 'fond',
  'font', 'food', 'fool', 'foot', 'ford', 'fore', 'fork', 'form', 'fort',
  'four', 'free', 'from', 'fuel', 'full', 'fund', 'fuse', 'gain', 'gale',
  'gall', 'game', 'gate', 'gave', 'gaze', 'gear', 'gene', 'gift', 'girl',
  'give', 'glad', 'glow', 'glue', 'goal', 'goat', 'goes', 'gold', 'golf',
  'gone', 'good', 'grab', 'gray', 'grew', 'grid', 'grin', 'grip', 'grow',
  'gulf', 'gust', 'half', 'hall', 'halt', 'hand', 'hang', 'hard', 'harm',
  'harp', 'hate', 'have', 'hawk', 'head', 'heal', 'heap', 'heat', 'heel',
  'held', 'helm', 'help', 'here', 'hero', 'hike', 'hill', 'hire', 'hold',
  'hole', 'home', 'hook', 'hope', 'horn', 'hose', 'host', 'hour', 'huge',
  'hull', 'hung', 'hunt', 'hurt', 'idea', 'idle', 'inch', 'into', 'iron',
  'isle', 'item', 'join', 'joke', 'jump', 'junk', 'just', 'keen', 'keep',
  'kill', 'kind', 'king', 'knee', 'knew', 'know', 'lack', 'laid', 'lake',
  'lamb', 'lamp', 'land', 'lane', 'lark', 'last', 'late', 'lead', 'leaf',
  'lean', 'left', 'lend', 'lens', 'less', 'life', 'lift', 'like', 'lime',
  'line', 'link', 'lion', 'list', 'live', 'load', 'loan', 'lock', 'loft',
  'lone', 'long', 'look', 'loop', 'lore', 'lose', 'loss', 'lost', 'loud',
  'love', 'luck', 'lump', 'lung', 'made', 'mail', 'main', 'make', 'male',
  'mall', 'mane', 'mark', 'mars', 'mast', 'mate', 'maze', 'meal', 'mean',
  'meat', 'melt', 'mere', 'mesh', 'mile', 'milk', 'mill', 'mind', 'mine',
  'mint', 'miss', 'mist', 'mode', 'moon', 'more', 'most', 'move', 'much',
  'mute', 'myth', 'nail', 'name', 'near', 'neck', 'need', 'nest', 'news',
  'next', 'nice', 'nine', 'none', 'noon', 'norm', 'nose', 'note', 'noun',
  'obey', 'only', 'open', 'oven', 'over', 'pace', 'pack', 'page', 'paid',
  'pain', 'pair', 'pale', 'palm', 'park', 'part', 'pass', 'past', 'path',
  'peak', 'peel', 'peer', 'pick', 'pile', 'pine', 'pipe', 'plan', 'play',
  'plod', 'plot', 'plow', 'plum', 'plus', 'poem', 'poet', 'pole', 'pool',
  'poor', 'pore', 'port', 'pose', 'post', 'pour', 'pray', 'prey', 'prod',
  'pull', 'pure', 'push', 'rage', 'rail', 'rain', 'rake', 'rank', 'rate',
  'read', 'real', 'reap', 'reed', 'reef', 'reel', 'rely', 'rent', 'rest',
  'rice', 'rich', 'ride', 'ring', 'rise', 'risk', 'road', 'roam', 'roar',
  'robe', 'rock', 'role', 'roll', 'roof', 'room', 'root', 'rope', 'rose',
  'rule', 'rush', 'rust', 'safe', 'sage', 'sail', 'sake', 'sale', 'salt',
  'same', 'sand', 'sang', 'save', 'scan', 'seal', 'seam', 'seat', 'seed',
  'seek', 'seem', 'sell', 'send', 'ship', 'shoe', 'shot', 'show', 'shut',
  'sick', 'side', 'sigh', 'sign', 'silk', 'sing', 'sink', 'site', 'size',
  'skin', 'slab', 'slam', 'slap', 'slim', 'slip', 'slot', 'slow', 'slug',
  'snap', 'snow', 'soak', 'soap', 'soar', 'sock', 'soft', 'soil', 'sold',
  'sole', 'some', 'song', 'soon', 'sort', 'soul', 'soup', 'sour', 'span',
  'spin', 'spot', 'spur', 'stab', 'star', 'stay', 'stem', 'step', 'stir',
  'stop', 'stub', 'stun', 'such', 'suit', 'swam', 'swap', 'sway', 'swim',
  'tail', 'tale', 'talk', 'tall', 'tame', 'tank', 'tape', 'task', 'taut',
  'tear', 'tell', 'term', 'text', 'than', 'that', 'them', 'then', 'they',
  'thin', 'this', 'tide', 'tied', 'tile', 'till', 'time', 'tiny', 'tire',
  'toad', 'told', 'toll', 'tomb', 'tome', 'tone', 'tore', 'torn', 'tour',
  'town', 'trap', 'tree', 'trim', 'trip', 'trot', 'true', 'tube', 'tune',
  'turn', 'tusk', 'twin', 'type', 'ugly', 'undo', 'unit', 'upon', 'used',
  'user', 'vain', 'vale', 'vane', 'vary', 'vast', 'veil', 'vein', 'verb',
  'vest', 'view', 'vine', 'void', 'volt', 'vote', 'wade', 'wage', 'wake',
  'walk', 'wall', 'wane', 'want', 'ward', 'warm', 'warn', 'warp', 'wave',
  'weak', 'weal', 'wear', 'weed', 'week', 'well', 'went', 'were', 'west',
  'wide', 'wild', 'will', 'wind', 'wine', 'wing', 'wire', 'wise', 'wish',
  'with', 'wood', 'wool', 'word', 'wore', 'work', 'worm', 'worn', 'wove',
  'yard', 'yarn', 'year', 'yell', 'your', 'zone',
];

const LONG_WORDS = [
  'about', 'above', 'abuse', 'adopt', 'adult', 'after', 'again', 'agent',
  'agree', 'ahead', 'allow', 'alone', 'along', 'alter', 'angel', 'anger',
  'angle', 'ankle', 'annex', 'apple', 'apply', 'arena', 'argue', 'arise',
  'armor', 'aroma', 'array', 'aside', 'asset', 'avoid', 'awake', 'award',
  'aware', 'badly', 'baker', 'basic', 'basis', 'batch', 'began', 'begin',
  'being', 'below', 'bench', 'bingo', 'black', 'blade', 'blame', 'bland',
  'blank', 'blast', 'blaze', 'bleed', 'blend', 'bless', 'blind', 'block',
  'blood', 'bloom', 'blown', 'board', 'boast', 'bonus', 'bored', 'bound',
  'brain', 'brand', 'brave', 'bread', 'break', 'breed', 'brick', 'bride',
  'brief', 'bring', 'broad', 'broke', 'brook', 'broom', 'brown', 'brush',
  'build', 'built', 'burst', 'buyer', 'cable', 'cargo', 'catch', 'cause',
  'cedar', 'chain', 'chair', 'chaos', 'charm', 'chase', 'cheap', 'check',
  'cheek', 'cheer', 'chess', 'chest', 'chief', 'child', 'china', 'choke',
  'claim', 'clank', 'class', 'claw', 'clean', 'clear', 'clerk', 'click',
  'cliff', 'climb', 'cling', 'clock', 'clone', 'close', 'cloud', 'clout',
  'clash', 'cobra', 'color', 'comma', 'coral', 'could', 'count', 'court',
  'cover', 'craft', 'crash', 'crave', 'crazy', 'cream', 'creek', 'crisp',
  'cross', 'crowd', 'crown', 'crush', 'curve', 'cycle', 'daily', 'dance',
  'dealt', 'death', 'debut', 'delta', 'dense', 'depot', 'depth', 'derby',
  'devil', 'dingy', 'dirty', 'dizzy', 'dodge', 'doing', 'doubt', 'dough',
  'draft', 'drain', 'drake', 'drama', 'drank', 'drape', 'dream', 'dress',
  'dried', 'drift', 'drink', 'drive', 'drone', 'drove', 'drown', 'drove',
  'drown', 'drunk', 'dryer', 'early', 'earth', 'eight', 'elder', 'elite',
  'empty', 'ended', 'enemy', 'enter', 'entry', 'equal', 'error', 'essay',
  'event', 'exact', 'every', 'excel', 'extra', 'fable', 'faced', 'faint',
  'fairy', 'faith', 'false', 'fancy', 'fatal', 'fault', 'feast', 'fiber',
  'field', 'fifth', 'fifty', 'fight', 'final', 'first', 'fixed', 'flame',
  'flash', 'flask', 'flaw', 'flesh', 'float', 'flood', 'floor', 'flour',
  'flush', 'focus', 'foggy', 'force', 'forge', 'forth', 'forum', 'found',
  'frame', 'frank', 'fraud', 'fresh', 'front', 'frost', 'frown', 'froze',
  'fruit', 'funny', 'given', 'gland', 'glass', 'globe', 'gloom', 'glory',
  'gloss', 'glove', 'going', 'grace', 'grade', 'grain', 'grand', 'grant',
  'grape', 'grasp', 'grass', 'grave', 'great', 'green', 'greet', 'grief',
  'grill', 'groan', 'gross', 'group', 'grove', 'gruel', 'guard', 'guess',
  'guest', 'guide', 'guild', 'guile', 'guise', 'gusto', 'gypsy', 'habit',
  'happy', 'harsh', 'haven', 'heart', 'heavy', 'hence', 'hinge', 'hippo',
  'hoist', 'holly', 'honor', 'horse', 'hotel', 'house', 'human', 'humor',
  'hurry', 'icing', 'image', 'inbox', 'index', 'indie', 'infer', 'inner',
  'input', 'inter', 'intro', 'invent', 'judge', 'juice', 'juicy', 'jumpy',
  'karma', 'kayak', 'knife', 'knock', 'known', 'label', 'lance', 'laser',
  'laugh', 'layer', 'learn', 'lease', 'least', 'legal', 'lemon', 'level',
  'light', 'limit', 'linen', 'liner', 'lingo', 'liver', 'local', 'lodge',
  'logic', 'loser', 'lover', 'lower', 'lucky', 'lunar', 'lyric', 'magic',
  'major', 'maker', 'manor', 'maple', 'march', 'marsh', 'match', 'mayor',
  'media', 'mercy', 'merit', 'metal', 'minor', 'minus', 'mirage', 'model',
  'money', 'monk', 'month', 'moral', 'motor', 'motto', 'mount', 'mouse',
  'mouth', 'moved', 'mover', 'movie', 'muddy', 'music', 'night', 'ninja',
  'noble', 'noisy', 'north', 'noted', 'novel', 'nurse', 'ocean', 'offer',
  'often', 'older', 'onset', 'opera', 'orbit', 'order', 'other', 'ought',
  'ounce', 'outer', 'owned', 'owner', 'ozone', 'paint', 'panel', 'panic',
  'paper', 'patch', 'pause', 'peace', 'pedal', 'pearl', 'penny', 'phase',
  'phone', 'photo', 'piano', 'pilot', 'pitch', 'pixel', 'place', 'plain',
  'plane', 'plant', 'plate', 'plaza', 'plead', 'pluck', 'plume', 'plunge',
  'poise', 'polar', 'polka', 'porch', 'pouch', 'pound', 'power', 'press',
  'price', 'pride', 'prime', 'prince', 'print', 'prior', 'prize', 'probe',
  'prone', 'proof', 'prose', 'proud', 'prove', 'prowl', 'proxy', 'pulse',
  'punch', 'pupil', 'queen', 'query', 'quest', 'queue', 'quick', 'quiet',
  'quota', 'quote', 'rabbi', 'radio', 'rainy', 'rally', 'ranch', 'range',
  'rapid', 'ratio', 'reach', 'realm', 'rebel', 'relay', 'relic', 'renew',
  'repay', 'rider', 'ridge', 'right', 'risky', 'rival', 'river', 'robin',
  'robot', 'rocky', 'rouge', 'rough', 'round', 'route', 'rover', 'royal',
  'rugby', 'ruler', 'rumor', 'saint', 'salad', 'sandy', 'sauce', 'savvy',
  'scale', 'scary', 'scene', 'score', 'scout', 'screw', 'sense', 'serve',
  'setup', 'seven', 'shade', 'shake', 'shale', 'shall', 'shame', 'shape',
  'share', 'shark', 'sharp', 'sheet', 'shelf', 'shell', 'shift', 'shine',
  'shirt', 'shock', 'shoot', 'short', 'shout', 'sight', 'sigma', 'silent',
  'since', 'sixth', 'sixty', 'sized', 'skill', 'skull', 'slate', 'slave',
  'sleep', 'slick', 'slide', 'slope', 'smart', 'smell', 'smile', 'smoke',
  'snail', 'snake', 'sneak', 'solar', 'solid', 'solve', 'sorry', 'south',
  'space', 'spare', 'spark', 'speak', 'spend', 'spice', 'spike', 'spine',
  'spite', 'split', 'spoke', 'spoon', 'sport', 'spray', 'stack', 'stage',
  'stain', 'stake', 'stale', 'stall', 'stamp', 'stand', 'stare', 'stark',
  'start', 'state', 'steak', 'steal', 'steam', 'steel', 'steep', 'steer',
  'stern', 'stick', 'stiff', 'still', 'sting', 'stink', 'stoke', 'stone',
  'stood', 'store', 'storm', 'story', 'stout', 'stove', 'strap', 'straw',
  'stray', 'strip', 'stuck', 'study', 'stuff', 'style', 'sugar', 'suite',
  'sunny', 'super', 'surge', 'sweet', 'swept', 'swift', 'sword', 'swore',
  'table', 'taste', 'teach', 'tense', 'tenth', 'thorn', 'those', 'three',
  'threw', 'throw', 'thumb', 'tiara', 'tiger', 'timer', 'tired', 'titan',
  'toast', 'today', 'token', 'topic', 'torch', 'total', 'touch', 'tough',
  'tower', 'toxic', 'track', 'trade', 'train', 'trait', 'tread', 'treat',
  'trend', 'trial', 'tribe', 'trick', 'tried', 'trigger', 'troop', 'trove',
  'truck', 'truly', 'trunk', 'trust', 'truth', 'tumor', 'tutor', 'twist',
  'ultra', 'uncle', 'under', 'unify', 'union', 'unity', 'until', 'upper',
  'upset', 'urban', 'usage', 'usual', 'utter', 'valid', 'value', 'valve',
  'vigor', 'viral', 'virus', 'visit', 'visor', 'vista', 'vital', 'vivid',
  'vocal', 'voice', 'vodka', 'vortex', 'voted', 'voter', 'vault', 'wager',
  'waste', 'watch', 'water', 'weary', 'weave', 'weigh', 'whale', 'wheat',
  'wheel', 'where', 'while', 'white', 'whole', 'whose', 'witch', 'woman',
  'women', 'world', 'worry', 'worth', 'would', 'wound', 'wrath', 'wreck',
  'wrist', 'wrote', 'young', 'yours', 'youth',
];

const INSANE_WORDS = [
  'ability', 'absence', 'academy', 'account', 'acquire', 'address',
  'advance', 'against', 'anxiety', 'balance', 'bandage', 'barrier',
  'because', 'believe', 'between', 'billion', 'brother', 'cabinet',
  'caliber', 'captain', 'capture', 'century', 'certain', 'chamber',
  'chapter', 'charity', 'climate', 'cluster', 'collect', 'combine',
  'command', 'company', 'complex', 'concern', 'confirm', 'connect',
  'consume', 'contain', 'content', 'control', 'convert', 'correct',
  'country', 'courage', 'cousins', 'current', 'customs', 'defence',
  'deliver', 'deserve', 'despite', 'diamond', 'display', 'dispute',
  'distant', 'disturb', 'disease', 'divided', 'dolphin', 'driving',
  'dynamic', 'economy', 'edition', 'embrace', 'emotion', 'engaged',
  'evening', 'examine', 'example', 'excited', 'explain', 'express',
  'extreme', 'factory', 'failure', 'fantasy', 'feature', 'feeling',
  'festival', 'fiction', 'finance', 'fitness', 'forward', 'freedom',
  'general', 'genuine', 'graphic', 'growing', 'harmony', 'history',
  'holiday', 'horizon', 'hospital', 'hostile', 'however', 'hunting',
  'impulse', 'inspect', 'inspire', 'install', 'instant', 'intense',
  'involve', 'justice', 'kingdom', 'kitchen', 'knowing', 'language',
  'lantern', 'leading', 'leaving', 'library', 'linking', 'logical',
  'machine', 'massive', 'maximum', 'meaning', 'medical', 'mention',
  'message', 'million', 'minimum', 'miracle', 'mission', 'mixture',
  'monitor', 'monster', 'morning', 'mystery', 'nothing', 'nuclear',
  'obvious', 'opinion', 'perfect', 'perhaps', 'pioneer', 'plastic',
  'playing', 'popular', 'portion', 'poverty', 'premier', 'present',
  'prevent', 'primary', 'privacy', 'problem', 'process', 'produce',
  'program', 'project', 'protect', 'quality', 'quarter', 'quickly',
  'radical', 'reading', 'realize', 'reality', 'receive', 'reflect',
  'release', 'replace', 'require', 'respect', 'restore', 'reunion',
  'reverse', 'routine', 'roughly', 'running', 'science', 'section',
  'serious', 'servant', 'service', 'setting', 'several', 'shelter',
  'similar', 'society', 'soldier', 'sorcery', 'speaker', 'species',
  'sponsor', 'stadium', 'station', 'staying', 'storage', 'strange',
  'student', 'success', 'suppose', 'surface', 'survive', 'suspect',
  'sustain', 'teacher', 'texture', 'theater', 'through', 'thunder',
  'tonight', 'tourism', 'trading', 'trainer', 'trauma', 'triumph',
  'trouble', 'turning', 'typical', 'undergo', 'uniform', 'unknown',
  'unusual', 'upstairs', 'version', 'village', 'violent', 'virtual',
  'visible', 'visitor', 'waiting', 'walking', 'warrior', 'welfare',
  'western', 'whether', 'whisper', 'window', 'wisdom', 'working',
  'writing', 'younger',
];

// --- Cost Calculation ---
/**
 * Calculate the "cost" of typing a word using ASD keys.
 * A = press A (1)
 * S = shift last letter up (1 per shift)
 * D = delete (1)
 *
 * Optimal strategy: type A, then shift to target letter.
 * Cost per letter = 1 (A press) + (letterIndex) shifts
 * e.g., 'a' = 1, 'b' = 2, 'c' = 3, ... 'z' = 26
 */
export function calcWordCost(word: string): number {
  let cost = 0;
  for (const ch of word.toLowerCase()) {
    const idx = ch.charCodeAt(0) - 97; // 0 for 'a'| 25 for 'z'
    cost += 1 + idx; // 1 A-press + idx S-presses
  }
  return cost;
}

// --- Difficulty Configs ---
export const DIFFICULTY_CONFIGS: Record<Difficulty, DifficultyConfig> = {
  easy: {
    label: 'EASY',
    description: 'Short words with a generous time limit for new players.',
    minWordLen: 3,
    maxWordLen: 4,
    timePerCost: 0.50,
    bufferSeconds: 8,
    scoreMultiplier: 1,
    color: '#39ff14',
  },
  medium: {
    label: 'MEDIUM',
    description: 'Medium words with a comfortable time limit for casual players.',
    minWordLen: 4,
    maxWordLen: 5,
    timePerCost: 0.35,
    bufferSeconds: 3,
    scoreMultiplier: 1.5,
    color: '#ffb000',
  },
  hard: {
    label: 'HARD',
    description: 'Long words with a tight time limit for skilled players.',
    minWordLen: 5,
    maxWordLen: 7,
    timePerCost: 0.25,
    bufferSeconds: 1.5,
    scoreMultiplier: 3,
    color: '#ff3131',
  },
  insane: {
    label: 'INSANE',
    description: 'Longer words with an unforgiving time limit for hardcore players.',
    minWordLen: 7,
    maxWordLen: 9,
    timePerCost: 0.20,
    bufferSeconds: 1,
    scoreMultiplier: 5,
    color: '#9900FF',
  },
};

export const MODE_CONFIGS: Record<GameMode, ModeConfig> = {
  classic: {
    label: 'CLASSIC',
    description: 'Type real words using the ASD keyboard. Beat 10 levels to win.',
    icon: '◈',
  },
  scrambled: {
    label: 'SCRAMBLED',
    description: 'Type words made of random letters using the ASD keyboard. Beat 10 levels to win.',
    icon: '♠',
  },
  endless: {
    label: 'ENDLESS',
    description: 'Type real words using the ASD keyboard. Endless levels that get harder, but are always beatable.',
    icon: '∞',
  },
};

// --- Word Generators -------------------------------------------------------
function getRandom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function getWordBank(difficulty: Difficulty): string[] {
  switch (difficulty) {
    case 'easy': return SHORT_WORDS;
    case 'medium': return [...SHORT_WORDS, ...MEDIUM_WORDS];
    case 'hard': return [...MEDIUM_WORDS, ...LONG_WORDS];
    case 'insane': return [...LONG_WORDS, ...INSANE_WORDS];
  }
}

export function generateClassicWord(difficulty: Difficulty): string {
  const config = DIFFICULTY_CONFIGS[difficulty];
  const bank = getWordBank(difficulty).filter(
    w => w.length >= config.minWordLen && w.length <= config.maxWordLen
  );
  return getRandom(bank).toUpperCase();
}

export function generateScrambledWord(difficulty: Difficulty): string {
  const config = DIFFICULTY_CONFIGS[difficulty];
  const len = config.minWordLen + Math.floor(Math.random() * (config.maxWordLen - config.minWordLen + 1));
  const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  return Array.from({ length: len }, () => letters[Math.floor(Math.random() * 26)]).join('');
}

export function generateWord(mode: GameMode, difficulty: Difficulty): string {
  if (mode === 'scrambled') return generateScrambledWord(difficulty);
  return generateClassicWord(difficulty);
}

// --- Time Calculation ---
export function calcTimeForWord(word: string, difficulty: Difficulty, level: number, mode: GameMode): number {
  const config = DIFFICULTY_CONFIGS[difficulty];
  const cost = calcWordCost(word);
  let time = cost * config.timePerCost + config.bufferSeconds;

  if (mode === 'endless') {
    // Each level reduces the buffer by 0.15s, but minimum 1s buffer remains
    const levelReduction = Math.min(level * 0.15, config.bufferSeconds - 1);
    time = cost * config.timePerCost + Math.max(config.bufferSeconds - levelReduction, 1);
  }

  return Math.round(time * 10) / 10; // round to 1 decimal
}
