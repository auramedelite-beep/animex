import fs from 'node:fs';
import path from 'node:path';

const ROOT = 'C:/Users/ahmed/Downloads/AnimeX';
const SRC_DIR = path.join(ROOT, 'شخصيات الانمي');
const DEST_IMG_DIR = path.join(ROOT, 'public/characters');
const OUT_TS = path.join(ROOT, 'src/data/characters.ts');

fs.mkdirSync(DEST_IMG_DIR, { recursive: true });

// Format: [folder, filename, id, name, title, rarity, element, trigger, [power, speed, intelligence, durability, energy]]
// Stats are canon-accurate (1-99) based on manga/anime feats and official databooks.
const RAW_CHARS = [
  // === ATTACK ON TITAN (15) ===
  ['اتاك اون تايتن', 'Annie.jpg', 'aot-annie', 'Annie Leonhart', 'Female Titan', 'Epic', 'Frost', 'speed_blitz', [80, 84, 83, 84, 72]],
  ['اتاك اون تايتن', 'armin.jpg', 'aot-armin', 'Armin Arlert', 'Colossal Strategist', 'Epic', 'Tempest', 'tactical_drain', [84, 56, 95, 86, 76]],
  ['اتاك اون تايتن', 'Eren Jaeger.jpg', 'aot-eren', 'Eren Jaeger', 'Founding Titan', 'Legendary', 'Flame', 'comeback_fury', [90, 74, 84, 92, 88]],
  ['اتاك اون تايتن', 'Floch Forster.jpg', 'aot-floch', 'Floch Forster', 'Yeagerist Vanguard', 'Common', 'Flame', 'comeback_fury', [52, 62, 68, 54, 48]],
  ['اتاك اون تايتن', 'Glottonous.jpg', 'aot-gluttonous', 'Gluttonous Titan', 'Pure Titan', 'Common', 'Shadow', 'iron_fortress', [58, 42, 24, 62, 40]],
  ['اتاك اون تايتن', 'Grisha Yeager.jpg', 'aot-grisha', 'Grisha Yeager', 'Attack Titan', 'Rare', 'Spirit', 'hidden_ambush', [76, 66, 84, 78, 70]],
  ['اتاك اون تايتن', 'hange zoe.jpg', 'aot-hange', 'Hange Zoe', 'Scout Commander', 'Rare', 'Cyber', 'tactical_drain', [64, 74, 93, 66, 62]],
  ['اتاك اون تايتن', 'Kenny Ackerman.jpg', 'aot-kenny', 'Kenny Ackerman', 'Kenny the Ripper', 'Epic', 'Shadow', 'hidden_ambush', [79, 85, 80, 76, 66]],
  ['اتاك اون تايتن', 'mikasa.jpg', 'aot-mikasa', 'Mikasa Ackerman', 'Ackerman Blade', 'Legendary', 'Tempest', 'speed_blitz', [84, 90, 81, 82, 72]],
  ['اتاك اون تايتن', 'Pieck finger.jpg', 'aot-pieck', 'Pieck Finger', 'Cart Titan', 'Rare', 'Spirit', 'iron_fortress', [68, 72, 88, 82, 74]],
  ['اتاك اون تايتن', 'zeke.jpg', 'aot-zeke', 'Zeke Yeager', 'Beast Titan', 'Epic', 'Void', 'energy_overdrive', [82, 66, 91, 80, 76]],
  ['اتاك اون تايتن', 'ليفاي.jpg', 'aot-levi', 'Levi Ackerman', "Humanity's Strongest", 'Mythic', 'Tempest', 'speed_blitz', [86, 93, 88, 82, 74]],
  ['اتاك اون تايتن', '𝐸𝑟𝑤𝑖𝑛 𝑆𝑚𝑖𝑡ℎ.jpg', 'aot-erwin', 'Erwin Smith', 'Scout Commander', 'Legendary', 'Celestial', 'tactical_drain', [68, 72, 96, 75, 68]],
  ['اتاك اون تايتن', '𝑅𝑒𝑖𝑛𝑒𝑟 𝐵𝑟𝑎𝑢𝑛.jpg', 'aot-reiner', 'Reiner Braun', 'Armored Titan', 'Rare', 'Spirit', 'iron_fortress', [78, 62, 72, 92, 68]],
  ['اتاك اون تايتن', '𝑱𝒆𝒂𝒏 𝑲𝒊𝒓𝒔𝒄𝒉𝒕𝒆𝒊𝒏.jpg', 'aot-jean', 'Jean Kirstein', 'Scout Officer', 'Common', 'Tempest', 'underdog_surge', [62, 70, 78, 66, 56]],

  // === BLEACH (31) ===
  ['بليتش', 'Askin Nakk Le Vaar.jpg', 'bleach-askin', 'Askin Nakk Le Vaar', 'The Deathdealing', 'Epic', 'Void', 'tactical_drain', [82, 86, 90, 88, 86]],
  ['بليتش', 'Bambietta Basterbine.jpg', 'bleach-bambietta', 'Bambietta Basterbine', 'The Explode', 'Rare', 'Flame', 'energy_overdrive', [80, 78, 70, 76, 84]],
  ['بليتش', 'Gerard Valkyrie.jpg', 'bleach-gerard', 'Gerard Valkyrie', 'The Miracle', 'Legendary', 'Celestial', 'comeback_fury', [92, 84, 74, 96, 92]],
  ['بليتش', 'Gremmy Thoumeaux.jpg', 'bleach-gremmy', 'Gremmy Thoumeaux', 'The Visionary', 'Legendary', 'Void', 'hidden_ambush', [90, 82, 78, 84, 94]],
  ['بليتش', 'Hitsugaya Toushiro.jpg', 'bleach-toshiro', 'Toshiro Hitsugaya', '10th Division Captain', 'Epic', 'Frost', 'element_dominance', [85, 86, 86, 82, 88]],
  ['بليتش', 'Ichibe Hyosube.jpg', 'bleach-ichibe', 'Ichibe Hyosube', 'Monk of Ink', 'Mythic', 'Shadow', 'nullify_ability', [94, 91, 94, 93, 95]],
  ['بليتش', 'Jugram Haschwalth.jpg', 'bleach-jugram', 'Jugram Haschwalth', 'The Balance', 'Legendary', 'Celestial', 'underdog_surge', [90, 88, 92, 90, 91]],
  ['بليتش', 'Kenpachi Zaraki.jpg', 'bleach-kenpachi', 'Kenpachi Zaraki', '11th Division Beast', 'Mythic', 'Flame', 'critical_master', [96, 89, 64, 95, 92]],
  ['بليتش', 'Kyoraku.jpg', 'bleach-kyoraku', 'Shunsui Kyoraku', 'Captain Commander', 'Legendary', 'Shadow', 'hidden_ambush', [89, 88, 92, 86, 90]],
  ['بليتش', 'Lille Barro.jpg', 'bleach-lille', 'Lille Barro', 'The X-Axis', 'Epic', 'Celestial', 'critical_master', [89, 86, 82, 90, 90]],
  ['بليتش', 'Nemu Kurotsuchi.jpg', 'bleach-nemu', 'Nemu Kurotsuchi', 'Modified Soul', 'Common', 'Cyber', 'speed_blitz', [74, 80, 78, 74, 72]],
  ['بليتش', 'Oetsu Nimaiya.jpg', 'bleach-oetsu', 'Oetsu Nimaiya', 'Blade God', 'Legendary', 'Tempest', 'critical_master', [91, 93, 88, 86, 90]],
  ['بليتش', 'Pernida Parnkgjas.jpg', 'bleach-pernida', 'Pernida Parnkgjas', 'The Compulsory', 'Epic', 'Void', 'tactical_drain', [85, 78, 80, 90, 88]],
  ['بليتش', 'Retsu Unohana.jpg', 'bleach-unohana', 'Retsu Unohana', 'First Kenpachi', 'Legendary', 'Shadow', 'iron_fortress', [90, 88, 90, 91, 89]],
  ['بليتش', 'Senjumaru Shutara.jpg', 'bleach-senjumaru', 'Senjumaru Shutara', 'Great Weave Guard', 'Legendary', 'Spirit', 'hidden_ambush', [88, 88, 92, 86, 92]],
  ['بليتش', 'Soi Fon.jpg', 'bleach-soifon', 'Soi Fon', 'Stealth Commander', 'Rare', 'Tempest', 'speed_blitz', [78, 92, 80, 74, 78]],
  ['بليتش', 'Tier Harribel.jpg', 'bleach-harribel', 'Tier Harribel', 'Tercera Espada', 'Rare', 'Frost', 'element_dominance', [82, 82, 80, 82, 84]],
  ['بليتش', 'Uryu Ishida.jpg', 'bleach-uryu', 'Uryu Ishida', 'The Antithesis', 'Epic', 'Celestial', 'underdog_surge', [86, 87, 92, 83, 88]],
  ['بليتش', 'Yasutora Sado.jpg', 'bleach-chad', 'Yasutora Sado', 'Brazo Derecha', 'Common', 'Spirit', 'iron_fortress', [72, 64, 66, 78, 66]],
  ['بليتش', 'Yhwach.jpg', 'bleach-yhwach', 'Yhwach', 'The Almighty', 'Secret', 'Void', 'nullify_ability', [97, 94, 95, 96, 98]],
  ['بليتش', 'Yoruichi Shihoin.jpg', 'bleach-yoruichi', 'Yoruichi Shihoin', 'Flash Goddess', 'Epic', 'Tempest', 'speed_blitz', [84, 96, 85, 80, 85]],
  ['بليتش', 'أيزن.jpg', 'bleach-aizen', 'Sosuke Aizen', 'Kyoka Suigetsu', 'Secret', 'Void', 'hidden_ambush', [95, 93, 99, 97, 97]],
  ['بليتش', 'ايتشيغو.jpg', 'bleach-ichigo', 'Ichigo Kurosaki', 'True Bankai', 'Mythic', 'Shadow', 'energy_overdrive', [96, 96, 80, 93, 96]],
  ['بليتش', 'بياكويا.jpg', 'bleach-byakuya', 'Byakuya Kuchiki', 'Senbonzakura', 'Epic', 'Spirit', 'tactical_drain', [86, 89, 88, 84, 88]],
  ['بليتش', 'غريمجوو.jpg', 'bleach-grimmjow', 'Grimmjow Jaegerjaquez', 'Sexta Espada', 'Rare', 'Tempest', 'comeback_fury', [83, 85, 70, 82, 82]],
  ['بليتش', '𝐂𝐨𝐲𝐨𝐭𝐞 𝐒𝐭𝐚𝐫𝐫𝐤.jpg', 'bleach-starrk', 'Coyote Starrk', 'Primera Espada', 'Epic', 'Void', 'energy_overdrive', [86, 88, 84, 82, 90]],
  ['بليتش', '𝐒𝐡𝐮̄𝐡𝐞𝐢 𝐇𝐢𝐬𝐚𝐠𝐢.jpg', 'bleach-hisagi', 'Shuhei Hisagi', 'Kazeshini', 'Common', 'Shadow', 'underdog_surge', [72, 74, 76, 74, 72]],
  ['بليتش', '𝑈𝑟𝑎ℎ𝑎𝑟𝑎 𝐾𝑖𝑠𝑢𝑘𝑒.jpg', 'bleach-urahara', 'Kisuke Urahara', 'Master Strategist', 'Legendary', 'Spirit', 'tactical_drain', [85, 87, 99, 82, 88]],
  ['بليتش', '𝑲𝒖𝒄𝒉𝒊𝒌𝒊 𝑹𝒖𝒌𝒊𝒂.jpg', 'bleach-rukia', 'Rukia Kuchiki', 'Hakka no Togame', 'Rare', 'Frost', 'element_dominance', [80, 81, 82, 78, 84]],
  ['بليتش', '𝓨𝓪𝓶𝓪𝓶𝓸𝓽𝓸 𝓖𝓮𝓷𝓻𝔂𝓾𝓼𝓪𝓲.jpg', 'bleach-yamamoto', 'Genryusai Yamamoto', 'Ryujin Jakka', 'Mythic', 'Flame', 'element_dominance', [95, 90, 91, 92, 96]],
  ['بليتش', '𝙂𝙞𝙣 𝙄𝙘𝙝𝙞𝙢𝙖𝙧𝙪.jpg', 'bleach-gin', 'Gin Ichimaru', 'Kamishini no Yari', 'Epic', 'Shadow', 'hidden_ambush', [84, 89, 91, 78, 84]],

  // === DRAGON BALL (31) ===
  ['دراغون بول', 'اندرويد 17.jpg', 'db-android17', 'Android 17', 'Infinite Energy', 'Epic', 'Cyber', 'iron_fortress', [86, 87, 84, 88, 92]],
  ['دراغون بول', 'اندرويد 18.jpg', 'db-android18', 'Android 18', 'Cyber Striker', 'Rare', 'Cyber', 'energy_overdrive', [80, 82, 80, 82, 86]],
  ['دراغون بول', 'بابيدي.jpg', 'db-babidi', 'Babidi', 'Majin Sorcerer', 'Common', 'Void', 'hidden_ambush', [42, 46, 82, 40, 74]],
  ['دراغون بول', 'بارادوك.jpg', 'db-bardock', 'Bardock', 'Lone Saiyan', 'Rare', 'Flame', 'comeback_fury', [78, 78, 74, 78, 76]],
  ['دراغون بول', 'برولي.jpg', 'db-broly', 'Broly', 'Legendary Super Saiyan', 'Mythic', 'Flame', 'critical_master', [96, 92, 58, 96, 95]],
  ['دراغون بول', 'بولما.jpg', 'db-bulma', 'Bulma', 'Capsule Genius', 'Common', 'Cyber', 'tactical_drain', [22, 32, 99, 25, 18]],
  ['دراغون بول', 'بيكولو.jpg', 'db-piccolo', 'Piccolo', 'Orange Namekian', 'Epic', 'Spirit', 'tactical_drain', [89, 86, 91, 90, 89]],
  ['دراغون بول', 'ترانكس.jpg', 'db-trunks', 'Future Trunks', 'Sword of Hope', 'Epic', 'Tempest', 'comeback_fury', [87, 88, 84, 85, 88]],
  ['دراغون بول', 'جيرين.jpg', 'db-jiren', 'Jiren', 'Pride Trooper', 'Mythic', 'Flame', 'iron_fortress', [95, 95, 82, 96, 95]],
  ['دراغون بول', 'دايشنكان.jpg', 'db-grandpriest', 'Grand Priest', 'Supreme Angel', 'Secret', 'Celestial', 'nullify_ability', [99, 99, 98, 99, 99]],
  ['دراغون بول', 'زاماسو.jpg', 'db-zamasu', 'Zamasu', 'Immortal Kai', 'Epic', 'Celestial', 'iron_fortress', [86, 84, 86, 95, 88]],
  ['دراغون بول', 'زينو.jpg', 'db-zeno', 'Zeno', 'Omni-King', 'Secret', 'Celestial', 'nullify_ability', [99, 94, 65, 99, 99]],
  ['دراغون بول', 'سيل.jpg', 'db-cell', 'Perfect Cell', 'Bio-Android', 'Legendary', 'Cyber', 'energy_overdrive', [86, 86, 89, 88, 88]],
  ['دراغون بول', 'غاس.jpg', 'db-gas', 'Gas', 'Heeter Enforcer', 'Legendary', 'Void', 'speed_blitz', [94, 94, 76, 90, 93]],
  ['دراغون بول', 'غرانولا.jpg', 'db-granolah', 'Granolah', 'Cerealian Sniper', 'Legendary', 'Tempest', 'critical_master', [93, 94, 86, 88, 92]],
  ['دراغون بول', 'غوتانكس.jpg', 'db-gotenks', 'Gotenks', 'Fusion Warrior', 'Rare', 'Spirit', 'energy_overdrive', [83, 84, 64, 80, 86]],
  ['دراغون بول', 'غوجيتا.jpg', 'db-gogeta', 'Gogeta', 'Ultimate Fusion', 'Secret', 'Celestial', 'critical_master', [98, 97, 88, 96, 98]],
  ['دراغون بول', 'غوكو بلاك.jpg', 'db-gokublack', 'Goku Black', 'Super Saiyan Rosé', 'Legendary', 'Void', 'element_dominance', [90, 90, 86, 88, 91]],
  ['دراغون بول', 'غوكو.jpg', 'db-goku', 'Son Goku', 'Ultra Instinct', 'Mythic', 'Celestial', 'speed_blitz', [96, 98, 82, 95, 96]],
  ['دراغون بول', 'غوهان.jpg', 'db-gohan', 'Son Gohan', 'Beast Gohan', 'Legendary', 'Spirit', 'comeback_fury', [95, 93, 90, 92, 94]],
  ['دراغون بول', 'فريزا.jpg', 'db-frieza', 'Frieza', 'Black Frieza', 'Legendary', 'Void', 'energy_overdrive', [95, 94, 91, 92, 94]],
  ['دراغون بول', 'فيجيتا.jpg', 'db-vegeta', 'Vegeta', 'Ultra Ego', 'Mythic', 'Flame', 'comeback_fury', [96, 95, 89, 96, 95]],
  ['دراغون بول', 'كايو ساما.jpg', 'db-kingkai', 'King Kai', 'Northern Kai', 'Common', 'Spirit', 'tactical_drain', [48, 52, 86, 50, 66]],
  ['دراغون بول', 'كيد بو.jpg', 'db-kidbuu', 'Kid Buu', 'Pure Chaos', 'Epic', 'Void', 'hidden_ambush', [86, 86, 52, 94, 90]],
  ['دراغون بول', 'كيفلا.jpg', 'db-kefla', 'Kefla', 'Universe 6 Fusion', 'Epic', 'Tempest', 'energy_overdrive', [88, 90, 74, 85, 90]],
  ['دراغون بول', 'مستر بوبو.jpg', 'db-popo', 'Mr. Popo', 'Lookout Guardian', 'Common', 'Shadow', 'hidden_ambush', [50, 56, 74, 54, 58]],
  ['دراغون بول', 'مورو.jpg', 'db-moro', 'Moro', 'Planet Eater', 'Legendary', 'Void', 'tactical_drain', [93, 90, 92, 91, 95]],
  ['دراغون بول', 'ميروس.jpg', 'db-merus', 'Merus', 'Galactic Angel', 'Epic', 'Celestial', 'speed_blitz', [88, 95, 90, 86, 89]],
  ['دراغون بول', 'هيت.jpg', 'db-hit', 'Hit', 'Time-Skip Assassin', 'Legendary', 'Shadow', 'hidden_ambush', [89, 95, 92, 86, 88]],
  ['دراغون بول', 'ويس.jpg', 'db-whis', 'Whis', 'Angel Attendant', 'Mythic', 'Celestial', 'speed_blitz', [97, 99, 97, 97, 96]],
  ['دراغون بول', 'ياجيروبي.jpg', 'db-yajirobe', 'Yajirobe', 'Ronin Survivor', 'Common', 'Spirit', 'underdog_surge', [44, 46, 54, 52, 34]],

  // === NARUTO (36) ===
  ['ناروتو', 'اسوما.jpg', 'naruto-asuma', 'Asuma Sarutobi', 'Wind Blade', 'Common', 'Flame', 'element_dominance', [72, 72, 76, 72, 70]],
  ['ناروتو', 'اوبيتو.jpg', 'naruto-obito', 'Obito Uchiha', 'Kamui Phantom', 'Legendary', 'Void', 'hidden_ambush', [90, 90, 88, 90, 91]],
  ['ناروتو', 'اوروتشيمارو.jpg', 'naruto-orochimaru', 'Orochimaru', 'Immortal Sannin', 'Epic', 'Shadow', 'tactical_drain', [82, 82, 96, 88, 86]],
  ['ناروتو', 'ايتاشي.jpg', 'naruto-itachi', 'Itachi Uchiha', 'Tsukuyomi Master', 'Mythic', 'Flame', 'tactical_drain', [87, 90, 97, 78, 89]],
  ['ناروتو', 'اينو.jpg', 'naruto-ino', 'Ino Yamanaka', 'Mind Transfer', 'Common', 'Spirit', 'tactical_drain', [52, 62, 78, 56, 66]],
  ['ناروتو', 'باين.jpg', 'naruto-pain', 'Pain', 'Six Paths of Pain', 'Legendary', 'Void', 'nullify_ability', [91, 86, 90, 88, 93]],
  ['ناروتو', 'بيي.jpg', 'naruto-bee', 'Killer Bee', 'Eight-Tails Jinchuriki', 'Epic', 'Tempest', 'energy_overdrive', [88, 86, 76, 88, 91]],
  ['ناروتو', 'تسونادي.jpg', 'naruto-tsunade', 'Tsunade', 'Fifth Hokage', 'Epic', 'Spirit', 'iron_fortress', [90, 76, 86, 91, 84]],
  ['ناروتو', 'تنتن.jpg', 'naruto-tenten', 'Tenten', 'Weapon Master', 'Common', 'Cyber', 'critical_master', [60, 68, 70, 58, 60]],
  ['ناروتو', 'توبيراما.jpg', 'naruto-tobirama', 'Tobirama Senju', 'Second Hokage', 'Legendary', 'Frost', 'speed_blitz', [88, 93, 94, 85, 89]],
  ['ناروتو', 'جيرايا.jpg', 'naruto-jiraiya', 'Jiraiya', 'Toad Sage', 'Legendary', 'Flame', 'energy_overdrive', [87, 84, 88, 86, 90]],
  ['ناروتو', 'دانزو.jpg', 'naruto-danzo', 'Danzo Shimura', 'Root Commander', 'Rare', 'Shadow', 'hidden_ambush', [78, 76, 88, 76, 80]],
  ['ناروتو', 'رووك لي.jpg', 'naruto-rocklee', 'Rock Lee', 'Eight Gates Youth', 'Rare', 'Spirit', 'speed_blitz', [84, 91, 66, 82, 54]],
  ['ناروتو', 'رين.jpg', 'naruto-rin', 'Rin Nohara', 'Medical Ninja', 'Common', 'Spirit', 'underdog_surge', [48, 58, 72, 52, 60]],
  ['ناروتو', 'زابوزا.jpg', 'naruto-zabuza', 'Zabuza Momochi', 'Demon of the Mist', 'Rare', 'Frost', 'hidden_ambush', [76, 78, 78, 76, 72]],
  ['ناروتو', 'زيتسو.jpg', 'naruto-zetsu', 'Zetsu', 'Shadow Spy', 'Common', 'Shadow', 'hidden_ambush', [58, 64, 86, 66, 68]],
  ['ناروتو', 'ساسكي.jpg', 'naruto-sasuke', 'Sasuke Uchiha', 'Rinnegan Avenger', 'Mythic', 'Tempest', 'critical_master', [94, 95, 92, 90, 94]],
  ['ناروتو', 'ساسوري.jpg', 'naruto-sasori', 'Sasori', 'Red Sand Puppeteer', 'Rare', 'Cyber', 'tactical_drain', [78, 76, 88, 78, 78]],
  ['ناروتو', 'ساكورا.jpg', 'naruto-sakura', 'Sakura Haruno', 'Byakugou Striker', 'Rare', 'Spirit', 'iron_fortress', [84, 76, 84, 84, 78]],
  ['ناروتو', 'ساي.jpg', 'naruto-sai', 'Sai', 'Ink Beast Artist', 'Common', 'Shadow', 'hidden_ambush', [66, 72, 78, 64, 68]],
  ['ناروتو', 'شيكامارو.jpg', 'naruto-shikamaru', 'Shikamaru Nara', 'Shadow Strategist', 'Epic', 'Shadow', 'tactical_drain', [64, 70, 98, 65, 72]],
  ['ناروتو', 'غارا.jpg', 'naruto-gaara', 'Gaara', 'Fifth Kazekage', 'Epic', 'Spirit', 'iron_fortress', [84, 78, 86, 90, 88]],
  ['ناروتو', 'كابيتو.jpg', 'naruto-kabuto', 'Kabuto Yakushi', 'Dragon Sage', 'Rare', 'Shadow', 'tactical_drain', [82, 82, 92, 84, 86]],
  ['ناروتو', 'كاغويا.jpg', 'naruto-kaguya', 'Kaguya Otsutsuki', 'Progenitor of Chakra', 'Secret', 'Celestial', 'nullify_ability', [96, 92, 76, 96, 99]],
  ['ناروتو', 'كاكاشي.jpg', 'naruto-kakashi', 'Kakashi Hatake', 'Copy Ninja', 'Legendary', 'Tempest', 'tactical_drain', [85, 88, 95, 80, 84]],
  ['ناروتو', 'كونان.jpg', 'naruto-konan', 'Konan', 'Paper Angel', 'Rare', 'Celestial', 'hidden_ambush', [78, 80, 84, 76, 82]],
  ['ناروتو', 'مادارا.jpg', 'naruto-madara', 'Madara Uchiha', 'Ghost of the Uchiha', 'Secret', 'Flame', 'energy_overdrive', [95, 93, 94, 94, 96]],
  ['ناروتو', 'مايت.jpg', 'naruto-guy', 'Might Guy', 'Night Guy', 'Legendary', 'Flame', 'underdog_surge', [95, 96, 72, 84, 70]],
  ['ناروتو', 'ميناتو.jpg', 'naruto-minato', 'Minato Namikaze', 'Yellow Flash', 'Mythic', 'Tempest', 'speed_blitz', [88, 97, 94, 82, 88]],
  ['ناروتو', 'ناروتو.jpg', 'naruto-naruto', 'Naruto Uzumaki', 'Seventh Hokage', 'Mythic', 'Celestial', 'comeback_fury', [95, 95, 82, 95, 97]],
  ['ناروتو', 'نيجي.jpg', 'naruto-neji', 'Neji Hyuga', 'Byakugan Prodigy', 'Rare', 'Spirit', 'critical_master', [76, 82, 84, 74, 74]],
  ['ناروتو', 'هاشيراما.jpg', 'naruto-hashirama', 'Hashirama Senju', 'God of Shinobi', 'Mythic', 'Spirit', 'iron_fortress', [93, 89, 87, 94, 95]],
  ['ناروتو', 'هوشيغاكي.jpg', 'naruto-kisame', 'Kisame Hoshigaki', 'Tailless Tailed Beast', 'Epic', 'Frost', 'energy_overdrive', [86, 80, 78, 86, 90]],
  ['ناروتو', 'هيدن.jpg', 'naruto-hidan', 'Hidan', 'Immortal Ritualist', 'Rare', 'Shadow', 'comeback_fury', [74, 74, 58, 90, 70]],
  ['ناروتو', 'هيناتا.jpg', 'naruto-hinata', 'Hinata Hyuga', 'Gentle Step', 'Rare', 'Spirit', 'underdog_surge', [68, 74, 76, 70, 74]],
  ['ناروتو', 'ياماتو.jpg', 'naruto-yamato', 'Yamato', 'Wood Style Captain', 'Common', 'Spirit', 'iron_fortress', [72, 72, 80, 76, 76]],

  // === ONE PIECE (37) ===
  ['ون بيس', 'Big Mom.jpg', 'op-bigmom', 'Big Mom', 'Emperor of Totto Land', 'Mythic', 'Flame', 'iron_fortress', [94, 80, 72, 96, 92]],
  ['ون بيس', 'Jinbe.jpg', 'op-jinbe', 'Jinbe', 'Knight of the Sea', 'Epic', 'Frost', 'iron_fortress', [84, 76, 84, 88, 80]],
  ['ون بيس', 'Kozuki.jpg', 'op-oden', 'Kozuki Oden', 'Wano Samurai', 'Legendary', 'Flame', 'critical_master', [91, 86, 76, 90, 88]],
  ['ون بيس', 'Kuzan.jpg', 'op-kuzan', 'Kuzan', 'Ice Admiral', 'Legendary', 'Frost', 'element_dominance', [90, 86, 86, 90, 91]],
  ['ون بيس', 'أيس.jpg', 'op-ace', 'Portgas D. Ace', 'Fire Fist', 'Epic', 'Flame', 'energy_overdrive', [84, 84, 78, 80, 86]],
  ['ون بيس', 'اكاينو.jpg', 'op-akainu', 'Akainu', 'Fleet Admiral', 'Legendary', 'Flame', 'element_dominance', [93, 84, 86, 92, 92]],
  ['ون بيس', 'اوستاس.jpg', 'op-kid', 'Eustass Kid', 'Magnetic Captain', 'Epic', 'Cyber', 'comeback_fury', [87, 80, 74, 86, 85]],
  ['ون بيس', 'اوسوب.jpg', 'op-usopp', 'Usopp', 'God Usopp', 'Common', 'Spirit', 'underdog_surge', [46, 58, 82, 56, 48]],
  ['ون بيس', 'ايمو ساما.jpg', 'op-imu', 'Imu', 'Sovereign of the World', 'Secret', 'Void', 'nullify_ability', [96, 90, 96, 94, 98]],
  ['ون بيس', 'باغي.jpg', 'op-buggy', 'Buggy', 'Star Clown', 'Common', 'Shadow', 'underdog_surge', [44, 54, 72, 64, 42]],
  ['ون بيس', 'بلاك بيرد.jpg', 'op-blackbeard', 'Blackbeard', 'Yami Yami Emperor', 'Mythic', 'Void', 'nullify_ability', [93, 78, 90, 92, 94]],
  ['ون بيس', 'دراغون.jpg', 'op-dragon', 'Monkey D. Dragon', 'Revolutionary Leader', 'Mythic', 'Tempest', 'hidden_ambush', [92, 90, 95, 90, 92]],
  ['ون بيس', 'دوفلامينغو.jpg', 'op-doflamingo', 'Donquixote Doflamingo', 'Heavenly Demon', 'Epic', 'Shadow', 'tactical_drain', [85, 84, 90, 84, 85]],
  ['ون بيس', 'رايلي.jpg', 'op-rayleigh', 'Silvers Rayleigh', 'Dark King', 'Legendary', 'Celestial', 'tactical_drain', [90, 90, 92, 86, 92]],
  ['ون بيس', 'روب.jpg', 'op-lucci', 'Rob Lucci', 'CP0 Leopard', 'Rare', 'Shadow', 'speed_blitz', [83, 88, 80, 82, 78]],
  ['ون بيس', 'روبين.jpg', 'op-robin', 'Nico Robin', 'Demon Child', 'Rare', 'Shadow', 'tactical_drain', [72, 72, 92, 70, 76]],
  ['ون بيس', 'روجر.jpg', 'op-roger', 'Gol D. Roger', 'Pirate King', 'Secret', 'Celestial', 'critical_master', [97, 92, 89, 94, 96]],
  ['ون بيس', 'زورو.jpg', 'op-zoro', 'Roronoa Zoro', 'King of Hell', 'Mythic', 'Tempest', 'critical_master', [91, 89, 76, 93, 90]],
  ['ون بيس', 'سابو.jpg', 'op-sabo', 'Sabo', 'Flame Emperor', 'Epic', 'Flame', 'energy_overdrive', [88, 88, 86, 84, 89]],
  ['ون بيس', 'سانجي.jpg', 'op-sanji', 'Vinsmoke Sanji', 'Black Leg', 'Epic', 'Flame', 'speed_blitz', [88, 93, 84, 89, 85]],
  ['ون بيس', 'شانكس.jpg', 'op-shanks', 'Shanks', 'Red-Haired Emperor', 'Secret', 'Celestial', 'nullify_ability', [95, 94, 92, 90, 97]],
  ['ون بيس', 'شوبر.jpg', 'op-chopper', 'Tony Tony Chopper', 'Monster Point', 'Common', 'Spirit', 'iron_fortress', [66, 62, 82, 68, 58]],
  ['ون بيس', 'غارب.jpg', 'op-garp', 'Monkey D. Garp', 'Hero of the Marines', 'Mythic', 'Spirit', 'iron_fortress', [95, 90, 84, 93, 92]],
  ['ون بيس', 'كاتاكوري.jpg', 'op-katakuri', 'Charlotte Katakuri', 'Future Sight', 'Legendary', 'Void', 'tactical_drain', [88, 89, 90, 88, 88]],
  ['ون بيس', 'كايدو.jpg', 'op-kaido', 'Kaido', 'King of the Beasts', 'Mythic', 'Flame', 'iron_fortress', [96, 89, 82, 98, 93]],
  ['ون بيس', 'كروكوديل.jpg', 'op-crocodile', 'Crocodile', 'Desert King', 'Rare', 'Spirit', 'tactical_drain', [80, 76, 90, 78, 82]],
  ['ون بيس', 'كوبي.jpg', 'op-koby', 'Koby', 'Honesty Impact', 'Common', 'Spirit', 'underdog_surge', [76, 78, 76, 74, 74]],
  ['ون بيس', 'كيزارو.jpg', 'op-kizaru', 'Kizaru', 'Light Admiral', 'Legendary', 'Celestial', 'speed_blitz', [90, 97, 84, 88, 91]],
  ['ون بيس', 'لاو.jpg', 'op-law', 'Trafalgar Law', 'Surgeon of Death', 'Legendary', 'Void', 'tactical_drain', [88, 86, 94, 84, 90]],
  ['ون بيس', 'لوفي.jpg', 'op-luffy', 'Monkey D. Luffy', 'Gear 5 Sun God', 'Mythic', 'Celestial', 'comeback_fury', [94, 94, 74, 95, 94]],
  ['ون بيس', 'لوكي.jpg', 'op-loki', 'Loki', 'Accursed Prince', 'Legendary', 'Shadow', 'hidden_ambush', [91, 84, 82, 92, 89]],
  ['ون بيس', 'ماركو.jpg', 'op-marco', 'Marco', 'Phoenix Commander', 'Epic', 'Flame', 'comeback_fury', [84, 88, 86, 92, 86]],
  ['ون بيس', 'ميهوك.jpg', 'op-mihawk', 'Dracule Mihawk', "World's Greatest Swordsman", 'Mythic', 'Shadow', 'critical_master', [94, 92, 90, 89, 92]],
  ['ون بيس', 'نامي.jpg', 'op-nami', 'Nami', 'Cat Burglar', 'Common', 'Tempest', 'element_dominance', [44, 60, 88, 46, 68]],
  ['ون بيس', 'هانكوك.jpg', 'op-hancock', 'Boa Hancock', 'Pirate Empress', 'Epic', 'Spirit', 'critical_master', [84, 84, 82, 80, 86]],
  ['ون بيس', 'وايت بيرد.jpg', 'op-whitebeard', 'Whitebeard', 'Strongest Man', 'Secret', 'Tempest', 'iron_fortress', [97, 86, 88, 96, 95]],
  ['ون بيس', 'ياماتو.jpg', 'op-yamato', 'Yamato', 'Guardian Deity', 'Epic', 'Frost', 'comeback_fury', [88, 86, 78, 89, 86]],
];

const ANIME_MAP = {
  'اتاك اون تايتن': 'Attack on Titan',
  'بليتش': 'Bleach',
  'دراغون بول': 'Dragon Ball',
  'ناروتو': 'Naruto',
  'ون بيس': 'One Piece',
};

const ELEM_COLORS = {
  Flame: ['#3f0d12', '#0a0714', '#ef4444'],
  Frost: ['#0c253d', '#080b19', '#38bdf8'],
  Tempest: ['#082c42', '#080917', '#22d3ee'],
  Cyber: ['#161447', '#060712', '#6366f1'],
  Spirit: ['#062e24', '#060914', '#10b981'],
  Shadow: ['#230e3d', '#080714', '#a855f7'],
  Celestial: ['#362807', '#0a0814', '#facc15'],
  Void: ['#310b3b', '#070614', '#ec4899'],
};

const cards = [];

for (const [folder, filename, id, name, title, rarity, element, trigger, stats] of RAW_CHARS) {
  const srcPath = path.join(SRC_DIR, folder, filename);
  const destPath = path.join(DEST_IMG_DIR, `${id}.jpg`);
  if (!fs.existsSync(srcPath)) {
    console.error('MISSING:', srcPath);
    continue;
  }
  fs.copyFileSync(srcPath, destPath);

  const [power, speed, intelligence, durability, energy] = stats;
  const [g0, g1, accent] = ELEM_COLORS[element];

  cards.push({
    id,
    name,
    nameAr: name,
    title,
    titleAr: title,
    anime: ANIME_MAP[folder],
    imageUrl: `/characters/${id}.jpg`,
    rarity,
    element,
    power,
    speed,
    intelligence,
    durability,
    energy,
    specialAbility: {
      id: `${id}-ab`,
      name: 'Total Power',
      nameAr: 'القوة الإجمالية',
      description: 'Pure canonical power rating.',
      descriptionAr: 'تقييم القوة الحقيقي للشخصية.',
      trigger,
      powerValue: 0,
    },
    visual: {
      hairColor: accent,
      eyeColor: accent,
      accentColor: accent,
      bgGradient: [g0, g1],
      archetype: 'katana',
    },
  });
}

const tsContent = `import { AnimeCard, ElementType, Rarity } from '../types/game';

export const RARITY_CONFIG: Record<
  Rarity,
  {
    labelAr: string;
    border: string;
    glow: string;
    badgeBg: string;
    text: string;
    rank: number;
    dropWeight: number;
  }
> = {
  Common: {
    labelAr: 'شائع',
    border: 'border-slate-400/60',
    glow: 'shadow-[0_0_16px_rgba(148,163,184,0.3)]',
    badgeBg: 'bg-slate-600/80',
    text: 'text-slate-200',
    rank: 1,
    dropWeight: 42,
  },
  Rare: {
    labelAr: 'نادر',
    border: 'border-sky-400/80',
    glow: 'shadow-[0_0_20px_rgba(56,189,248,0.45)]',
    badgeBg: 'bg-sky-600/85',
    text: 'text-sky-200',
    rank: 2,
    dropWeight: 28,
  },
  Epic: {
    labelAr: 'ملحمي',
    border: 'border-purple-400/85',
    glow: 'shadow-[0_0_24px_rgba(168,85,247,0.55)]',
    badgeBg: 'bg-purple-600/90',
    text: 'text-purple-200',
    rank: 3,
    dropWeight: 16,
  },
  Legendary: {
    labelAr: 'أسطوري',
    border: 'border-amber-400/90',
    glow: 'shadow-[0_0_28px_rgba(251,191,36,0.6)]',
    badgeBg: 'bg-amber-600/90',
    text: 'text-amber-200',
    rank: 4,
    dropWeight: 9,
  },
  Mythic: {
    labelAr: 'خرافي',
    border: 'border-rose-500/95',
    glow: 'shadow-[0_0_32px_rgba(244,63,94,0.7)]',
    badgeBg: 'bg-gradient-to-r from-rose-600 to-fuchsia-600',
    text: 'text-rose-200',
    rank: 5,
    dropWeight: 4,
  },
  Secret: {
    labelAr: 'سري',
    border: 'border-cyan-300',
    glow: 'shadow-[0_0_36px_rgba(34,211,238,0.85)]',
    badgeBg: 'bg-gradient-to-r from-cyan-500 via-purple-600 to-pink-500',
    text: 'text-cyan-100',
    rank: 6,
    dropWeight: 1,
  },
};

export const ELEMENT_CONFIG: Record<
  ElementType,
  { labelAr: string; color: string; beats: ElementType }
> = {
  Flame: { labelAr: 'نار', color: '#f97316', beats: 'Frost' },
  Frost: { labelAr: 'جليد', color: '#38bdf8', beats: 'Tempest' },
  Tempest: { labelAr: 'عاصفة', color: '#22d3ee', beats: 'Cyber' },
  Cyber: { labelAr: 'سيبراني', color: '#6366f1', beats: 'Spirit' },
  Spirit: { labelAr: 'روح', color: '#10b981', beats: 'Shadow' },
  Shadow: { labelAr: 'ظل', color: '#a855f7', beats: 'Celestial' },
  Celestial: { labelAr: 'سماوي', color: '#facc15', beats: 'Void' },
  Void: { labelAr: 'فراغ', color: '#ec4899', beats: 'Flame' },
};

export const STARTER_CARD_IDS = [
  'aot-jean',
  'aot-reiner',
  'bleach-rukia',
  'bleach-grimmjow',
  'db-bardock',
  'db-android18',
  'naruto-rocklee',
  'naruto-hinata',
  'op-nami',
  'op-usopp',
];

export const ANIME_SERIES = [
  'All',
  'Attack on Titan',
  'Bleach',
  'Dragon Ball',
  'Naruto',
  'One Piece',
] as const;

export const ANIME_CHARACTERS: AnimeCard[] = ${JSON.stringify(cards, null, 2)};

export function getCardById(id: string): AnimeCard {
  return ANIME_CHARACTERS.find((c) => c.id === id) ?? ANIME_CHARACTERS[0];
}
`;

fs.writeFileSync(OUT_TS, tsContent, 'utf8');
console.log(`Updated ${cards.length} characters with canon-accurate stats.`);
