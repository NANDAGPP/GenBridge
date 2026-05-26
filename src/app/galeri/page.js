"use client";

import React, { useState, useEffect } from "react";
import Navbar from "../../components/Navbar";
import PageHero from "../../components/PageHero";
import PageFooter from "../../components/PageFooter";
import { useLanguage } from "../../utils/useLanguage";
import { MessageCircle, Heart, Share2, Filter, Smile, X, Plus } from "lucide-react";

// Mock Data Cerita & Momen Hangat
const GALLERY_STORIES = [
  {
    id: 1,
    topicKey: "Kuliner",
    likes: 124,
    colorClass: "from-orange-500/20 to-amber-500/20 bg-white/70 border-orange-200/80 shadow-orange-100/50"
  },
  {
    id: 2,
    topicKey: "Sejarah",
    likes: 210,
    colorClass: "from-indigo-500/20 to-blue-500/20 bg-white/70 border-indigo-200/80 shadow-indigo-100/50"
  },
  {
    id: 3,
    topicKey: "Inspirasi",
    likes: 189,
    colorClass: "from-purple-500/20 to-pink-500/20 bg-white/70 border-purple-200/80 shadow-purple-100/50"
  },
  {
    id: 4,
    topicKey: "Sejarah",
    likes: 145,
    colorClass: "from-teal-500/20 to-emerald-500/20 bg-white/70 border-teal-200/80 shadow-teal-100/50"
  },
  {
    id: 5,
    topicKey: "Nasihat",
    likes: 167,
    colorClass: "from-rose-500/20 to-orange-500/20 bg-white/70 border-rose-200/80 shadow-rose-100/50"
  },
  {
    id: 6,
    topicKey: "Inspirasi",
    likes: 95,
    colorClass: "from-violet-500/20 to-indigo-500/20 bg-white/70 border-violet-200/80 shadow-violet-100/50"
  }
];

const getColorClassForTopic = (topicKey) => {
  const mappings = {
    "Kuliner": "from-orange-500/20 to-amber-500/20 bg-white/70 border-orange-200/80 shadow-orange-100/50",
    "Sejarah": "from-indigo-500/20 to-blue-500/20 bg-white/70 border-indigo-200/80 shadow-indigo-100/50",
    "Inspirasi": "from-purple-500/20 to-pink-500/20 bg-white/70 border-purple-200/80 shadow-purple-100/50",
    "Nasihat": "from-rose-500/20 to-orange-500/20 bg-white/70 border-rose-200/80 shadow-rose-100/50"
  };
  return mappings[topicKey] || "from-slate-500/20 to-slate-600/20 bg-white/70 border-slate-200/80 shadow-slate-100/50";
};

export default function GaleriPage() {
  const { t, lang } = useLanguage();
  const [activeTopic, setActiveTopic] = useState("Semua");
  const [likedStories, setLikedStories] = useState([]);
  
  // Custom stories states
  const [customStories, setCustomStories] = useState([]);
  const [showAddModal, setShowAddModal] = useState(false);
  
  // Form states
  const [title, setTitle] = useState("");
  const [quote, setQuote] = useState("");
  const [storyText, setStoryText] = useState("");
  const [topicKey, setTopicKey] = useState("Inspirasi");
  const [elderName, setElderName] = useState("");
  const [elderAge, setElderAge] = useState("");
  const [volunteerName, setVolunteerName] = useState("");
  const [volunteerAge, setVolunteerAge] = useState("");
  const [image, setImage] = useState("");

  // Load custom stories on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem("genbridge_custom_gallery_stories");
      if (stored) {
        setTimeout(() => {
          setCustomStories(JSON.parse(stored));
        }, 0);
      }
    } catch (e) {
      console.error("Gagal memuat galeri kustom:", e);
    }
  }, []);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 1024 * 1024) {
        alert(lang === "ID" 
          ? "Ukuran foto terlalu besar! Maksimal adalah 1MB agar dapat disimpan secara lokal." 
          : "Image size is too large! Maximum limit is 1MB to store locally.");
        return;
      }

      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAddStory = (e) => {
    e.preventDefault();
    if (!title.trim() || !quote.trim() || !storyText.trim() || !elderName.trim() || !volunteerName.trim()) {
      alert(lang === "ID" ? "Harap isi seluruh kolom yang wajib!" : "Please fill in all required fields!");
      return;
    }

    const newStory = {
      id: `custom-story-${Date.now()}`,
      topicKey,
      likes: 0,
      colorClass: getColorClassForTopic(topicKey),
      title: title.trim(),
      quote: quote.trim(),
      story: storyText.trim(),
      elder: `${elderName.trim()} (${elderAge.trim() || "70"})`,
      volunteer: `${volunteerName.trim()} (${volunteerAge.trim() || "20"})`,
      image: image
    };

    const updated = [newStory, ...customStories];
    setCustomStories(updated);
    try {
      localStorage.setItem("genbridge_custom_gallery_stories", JSON.stringify(updated));
    } catch (err) {
      console.error(err);
    }

    // Reset Form
    setTitle("");
    setQuote("");
    setStoryText("");
    setTopicKey("Inspirasi");
    setElderName("");
    setElderAge("");
    setVolunteerName("");
    setVolunteerAge("");
    setImage("");
    setShowAddModal(false);

    alert(lang === "ID" ? "Momen kisah berhasil dibagikan ke galeri!" : "Moment story successfully shared to gallery!");
  };

  const toggleLike = (id) => {
    if (likedStories.includes(id)) {
      setLikedStories(likedStories.filter((item) => item !== id));
    } else {
      setLikedStories([...likedStories, id]);
    }
  };

  const getTranslatedTopic = (topicKey) => {
    const mappings = {
      "Semua": { ID: "Semua", EN: "All", ZH: "全部", FR: "Tout", RU: "Все" },
      "Sejarah": { ID: "Sejarah", EN: "History", ZH: "历史", FR: "Histoire", RU: "История" },
      "Kuliner": { ID: "Kuliner", EN: "Culinary", ZH: "烹饪", FR: "Culinaire", RU: "Кулинария" },
      "Inspirasi": { ID: "Inspirasi", EN: "Inspiration", ZH: "Inspiration", FR: "Inspiration", RU: "Вдохновение" },
      "Nasihat": { ID: "Nasihat", EN: "Advice", ZH: "建议", FR: "Conseils", RU: "Советы" }
    };
    return mappings[topicKey]?.[lang] || topicKey;
  };

  const getTranslatedStories = () => {
    return GALLERY_STORIES.map((item) => {
      let title = "";
      let volunteer = "";
      let elder = "";
      let quote = "";
      let story = "";

      if (item.id === 1) {
        title = {
          ID: "Resep Sambal Mertua Legendaris",
          EN: "Legendary Mother-in-Law Chili Recipe",
          ZH: "传奇婆婆辣椒酱配方",
          FR: "Recette de sauce chili légendaire de la belle-mère",
          RU: "Легендарный рецепт соуса чили от свекрови"
        }[lang];
        volunteer = {
          ID: "Salsa Bella (21)",
          EN: "Salsa Bella (21)",
          ZH: "萨尔萨·贝拉 (21)",
          FR: "Salsa Bella (21)",
          RU: "Сальса Белла (21)"
        }[lang];
        elder = {
          ID: "Nenek Aminah (72)",
          EN: "Grandma Aminah (72)",
          ZH: "艾米娜奶奶 (72)",
          FR: "Grand-mère Aminah (72)",
          RU: "Бабушка Амина (72)"
        }[lang];
        quote = {
          ID: "Kunci rendang yang empuk itu bukan apinya yang besar, Salsa. Tapi kesabaran kita mengaduk santannya dengan hati gembira.",
          EN: "The key to tender rendang is not a high flame, Salsa. It is our patience in stirring the coconut milk with a joyful heart.",
          ZH: "萨尔萨，嫩牛肉巴东的秘诀不在于大火。而在于我们用快乐的心耐心搅拌椰奶。",
          FR: "La clé d'un rendang tendre n'est pas un feu vif, Salsa. C'est notre patience à remuer le lait de coco avec un cœur joyeux.",
          RU: "Секрет нежного ренданга не в сильном огне, Сальса. А в нашем терпении помешивать кокосовое молоко с радостным сердцем."
        }[lang];
        story = {
          ID: "Salsa, mahasiswa tata boga, mendapatkan resep rahasia bumbu rendang dan sambal mertua langsung dari Nenek Aminah. Obrolan 25 menit ini penuh canda tawa seputar kegagalan memasak Salsa di kampus.",
          EN: "Salsa, a culinary arts student, received the secret recipe for rendang spices and mother-in-law chili sauce directly from Grandma Aminah. This 25-minute conversation was filled with laughter about Salsa's cooking failures on campus.",
          ZH: "烹饪艺术学生萨尔萨直接从艾米娜奶奶那里得到了巴东香料和婆婆辣椒酱的秘密配方。这段25分钟的交谈充满了关于萨尔萨在校园里烹饪失败的欢声笑语。",
          FR: "Salsa, étudiante en arts culinaires, a reçu la recette secrète des épices rendang et de la sauce chili de la belle-mère directement de Grand-mère Aminah. Cette conversation de 25 minutes était pleine de rires sur les échecs culinaires de Salsa sur le campus.",
          RU: "Сальса, студентка кулинарного факультета, получила секретный рецепт специй для ренданга и соуса чили от свекрови прямо от бабушки Амины. Этот 25-минутный разговор был полон смеха над кулинарными неудачами Сальсы в колледже."
        }[lang];
      } else if (item.id === 2) {
        title = {
          ID: "Menatap Langit Agresi Militer 1947",
          EN: "Staring at the Sky: 1947 Military Aggression",
          ZH: "注视天空：1947年军事侵略",
          FR: "Regard vers le ciel : l'agression militaire de 1947",
          RU: "Взгляд в небо: Военная агрессия 1947 года"
        }[lang];
        volunteer = {
          ID: "Rian Hidayat (23)",
          EN: "Rian Hidayat (23)",
          ZH: "里安·希达亚特 (23)",
          FR: "Rian Hidayat (23)",
          RU: "Риан Хидаят (23)"
        }[lang];
        elder = {
          ID: "Kakek Budi (78)",
          EN: "Grandpa Budi (78)",
          ZH: "布迪爷爷 (78)",
          FR: "Grand-père Budi (78)",
          RU: "Дедушка Буди (78)"
        }[lang];
        quote = {
          ID: "Kami dulu bersembunyi di parit pertambangan setiap kali mendengar deru mesin pesawat Belanda. Tak pernah terpikir di masa tua saya bisa memanggil video anak muda seperti kamu.",
          EN: "We used to hide in mining trenches whenever we heard the roar of Dutch airplane engines. I never thought that in my old age, I would be video calling a young person like you.",
          ZH: "过去每当听到荷兰飞机引擎的轰鸣声，我们就会躲进矿井沟渠里。我从未想过在我晚年的时候，能像这样给像你这样的年轻人打视频电话。",
          FR: "Nous avions l'habitude de nous cacher dans des tranchées minières chaque fois que nous entendions le rugissement des moteurs d'avions néerlandais. Je n'aurais jamais pensé que dans ma vieillesse, je passerais un appel vidéo à un jeune comme toi.",
          RU: "Мы прятались в шахтных траншеях всякий раз, когда слышали гул моторов голландских самолетов. Никогда не думал, что на старости лет буду созваниваться по видеосвязи с таким молодым человеком, как ты."
        }[lang];
        story = {
          ID: "Rian yang menyukai sejarah nasional mendapat cerita saksi mata langsung dari Kakek Budi tentang bagaimana rakyat Ambarawa bahu-membahu menyuplai makanan bagi pejuang gerilya.",
          EN: "Rian, who is passionate about national history, got a first-hand eyewitness account from Grandpa Budi about how the people of Ambarawa worked hand-in-hand to supply food for guerrilla fighters.",
          ZH: "热爱国家历史的里安从布迪爷爷那里得到了第一手目击者叙述，讲述了安巴拉瓦人民如何携手为游击队员提供食物。",
          FR: "Rian, passionné d'histoire nationale, a obtenu un témoignage de première main de Grand-père Budi sur la façon dont les habitants d'Ambarawa travaillaient main dans la main pour approvisionner en nourriture les combattants de la guérilla.",
          RU: "Риан, увлекающийся национальной историей, получил из первых уст рассказ от дедушки Буди о том, как жители Амбаравы плечом к плечу снабжали продовольствием партизан."
        }[lang];
      } else if (item.id === 3) {
        title = {
          ID: "Nasihat Ketegaran Ujian Skripsi",
          EN: "Thesis Defense Resilience Advice",
          ZH: "论文答辩韧性建议",
          FR: "Conseil de résilience pour la soutenance de thèse",
          RU: "Совет по стойкости перед защитой диплома"
        }[lang];
        volunteer = {
          ID: "Dimas Anggara (22)",
          EN: "Dimas Anggara (22)",
          ZH: "迪马斯·安加拉 (22)",
          FR: "Dimas Anggara (22)",
          RU: "Димас Анггара (22)"
        }[lang];
        elder = {
          ID: "Nenek Kartini (75)",
          EN: "Grandma Kartini (75)",
          ZH: "卡蒂尼奶奶 (75)",
          FR: "Grand-mère Kartini (75)",
          RU: "Бабушка Картини (75)"
        }[lang];
        quote = {
          ID: "Skripsi itu gerbang kecil, Dimas. Kamu sudah melewati belasan tahun belajar. Anggap ini cara kamu menceritakan ilmu terbaikmu pada dunia. Jangan takut salah.",
          EN: "A thesis is a small gate, Dimas. You have gone through over a decade of studying. Think of this as your way of telling the world about your best knowledge. Do not be afraid of being wrong.",
          ZH: "论文是一扇小门，迪马斯。你已经经历了十多年的学习。把这看作是你向世界讲述你最好知识的方式。不要害怕犯错。",
          FR: "Une thèse est une petite porte, Dimas. Tu as passé plus d'une décennie à étudier. Vois cela comme ta façon de raconter au monde tes meilleures connaissances. N'aie pas peur de te tromper.",
          RU: "Диплом — это лишь маленькие ворота, Димас. Ты учился больше десяти лет. Думай об этом как о способе рассказать миру о своих лучших знаниях. Не бойся ошибиться."
        }[lang];
        story = {
          ID: "Dimas yang sedang tertekan berat karena revisi skripsi berulang kali, merasa terisi energinya setelah berkonsultasi dengan Nenek Kartini, pensiunan guru SD yang penuh kasih sayang.",
          EN: "Dimas, who was under high pressure due to repeated thesis revisions, felt energized after consulting with Grandma Kartini, a loving retired elementary school teacher.",
          ZH: "因反复修改论文而面临巨大压力的迪马斯，在与慈祥的退休小学教师卡蒂尼奶奶商量后，感到精力充沛。",
          FR: "Dimas, qui était sous forte pression en raison des révisions répétées de sa thèse, s'est senti redynamisé après avoir consulté Grand-mère Kartini, une enseignante d'école primaire retraitée et aimante.",
          RU: "Димас, который находился под сильным давлением из-за постоянных правок диплома, почувствовал прилив сил после общения с бабушкой Картини, любящей учительницей начальных классов на пенсии."
        }[lang];
      } else if (item.id === 4) {
        title = {
          ID: "Mesin Ketik vs Panggilan Video",
          EN: "Typewriters vs. Video Calls",
          ZH: "打字机与视频通话",
          FR: "Machines à écrire contre appels vidéo",
          RU: "Печатные машинки против видеозвонков"
        }[lang];
        volunteer = {
          ID: "Nadia Utami (19)",
          EN: "Nadia Utami (19)",
          ZH: "纳迪亚·乌塔米 (19)",
          FR: "Nadia Utami (19)",
          RU: "Надия Утами (19)"
        }[lang];
        elder = {
          ID: "Kakek Soekarno (81)",
          EN: "Grandpa Soekarno (81)",
          ZH: "苏加诺爷爷 (81)",
          FR: "Grand-père Soekarno (81)",
          RU: "Дедушка Сукарно (81)"
        }[lang];
        quote = {
          ID: "Surat cinta saya dulu ditulis dengan mesin ketik berisik, dikirim pos seminggu baru sampai. Sekarang kamu cuma perlu satu sentuhan layar untuk melihat wajah kakek.",
          EN: "My love letters used to be written on a noisy typewriter and sent by post, taking a week to arrive. Now you only need one touch of a screen to see your grandpa's face.",
          ZH: "我以前的情书是用吵闹的打字机写的，邮寄过去要花一个星期才能到。现在你只需要在屏幕上轻轻一点就能看到爷爷的脸。",
          FR: "Mes lettres d'amour étaient autrefois écrites sur une machine à écrire bruyante et envoyées par la poste, mettant une semaine à arriver. Maintenant, il te suffit d'un simple toucher d'écran pour voir le visage de ton grand-père.",
          RU: "Мои любовные письма раньше писались на шумной печатной машинке и отправлялись по почте, доходя за неделю. Теперь тебе нужно всего лишь раз коснуться экрана, чтобы увидеть лицо дедушки."
        }[lang];
        story = {
          ID: "Pertukaran komparasi teknologi zaman dulu dan sekarang. Kakek Soekarno terheran-heran melihat filter wajah kucing di aplikasi sembari mengenang masa-masa ia bertukar surat telegram.",
          EN: "An exchange comparing technology of the past and present. Grandpa Soekarno was amazed to see a cat face filter on the app while recalling the days he exchanged telegrams.",
          ZH: "一场比较过去与现在技术的交流。苏加诺爷爷在回忆起他交流电报的日子时，对在应用上看到猫脸滤镜感到十分惊奇。",
          FR: "Un échange comparant la technologie du passé et du présent. Grand-père Soekarno a été étonné de voir un filtre de visage de chat sur l'application tout en se rappelant l'époque où il échangeait des télégrammes.",
          RU: "Обмен сравнениями технологий прошлого и настоящего. Дедушка Сукарно был поражен, увидев фильтр с кошачьей мордочкой в приложении, вспоминая времена, когда он отправлял телеграммы."
        }[lang];
      } else if (item.id === 5) {
        title = {
          ID: "Mengatasi Kesepian di Kamar 3x4",
          EN: "Overcoming Loneliness in a 3x4 Room",
          ZH: "在3x4的房间里克服孤独",
          FR: "Surmonter la solitude dans une chambre de 3x4",
          RU: "Преодоление одиночества в комнате 3х4"
        }[lang];
        volunteer = {
          ID: "Putri Lestari (24)",
          EN: "Putri Lestari (24)",
          ZH: "普特里·莱斯塔里 (24)",
          FR: "Putri Lestari (24)",
          RU: "Путри Лестари (24)"
        }[lang];
        elder = {
          ID: "Nenek Aminah (72)",
          EN: "Grandma Aminah (72)",
          ZH: "艾米娜奶奶 (72)",
          FR: "Grand-mère Aminah (72)",
          RU: "Бабушка Амина (72)"
        }[lang];
        quote = {
          ID: "Kesepian itu seperti debu. Kalau dibiarkan menumpuk, sesak dada kita. Tapi kalau disapu setiap hari dengan bersyukur dan mengobrol, rumah jiwa kita bersih lagi.",
          EN: "Loneliness is like dust. If left to accumulate, it makes our chests tight. But if swept away every day with gratitude and conversation, the house of our soul becomes clean again.",
          ZH: "孤独就像灰尘。如果任其堆积，会让我们感到胸闷。但如果每天用感恩和谈话将其扫除，我们心灵的房屋就会重新变得干净。",
          FR: "La solitude est comme la poussière. Si on la laisse s'accumuler, elle nous oppresse la poitrine. Mais si on la balaye chaque jour avec gratitude et conversation, la maison de notre âme redevient propre.",
          RU: "Одиночество подобно пыли. Если позволить ей скапливаться, нам становится тяжело дышать. Но если подметать ее каждый день благодарностью и общением, дом нашей души снова станет чистым."
        }[lang];
        story = {
          ID: "Nenek Aminah menceritakan triknya agar tidak merasa sepi di panti jompo, yaitu dengan merawat tanaman hias di pot bekas botol mineral, memberi inspirasi bagi Putri yang kesepian di kos.",
          EN: "Grandma Aminah shared her trick for not feeling lonely in the nursing home: caring for ornamental plants in pots made from used mineral bottles, inspiring Putri who was lonely in her boarding room.",
          ZH: "艾米娜奶奶分享了她在敬老院不感到孤独的秘诀：在废弃矿泉水瓶做成的花盆里照料观赏植物，这启发了在出租屋里感到孤独的普特里。",
          FR: "Grand-mère Aminah a partagé son astuce pour ne pas se sentir seule à la maison de retraite : s'occuper de plantes ornementales dans des pots fabriqués à partir de bouteilles d'eau minérale usagées, inspirant Putri qui se sentait seule dans sa chambre d'étudiante.",
          RU: "Бабушка Амина поделилась своим секретом, как не чувствовать себя одинокой в доме престарелых: ухаживать за комнатными растениями в горшках из использованных бутылок из-под воды, что вдохновило Путри, которая страдала от одиночества в своей комнате."
        }[lang];
      } else if (item.id === 6) {
        title = {
          ID: "Belajar Merajut Sabar & Benang",
          EN: "Learning to Knit Patience & Yarn",
          ZH: "学习编织耐心与纱线",
          FR: "Apprendre à tricoter la patience et le fil",
          RU: "Учимся вязать терпение и пряжу"
        }[lang];
        volunteer = {
          ID: "Vina Amanda (20)",
          EN: "Vina Amanda (20)",
          ZH: "维纳·阿曼达 (20)",
          FR: "Vina Amanda (20)",
          RU: "Вина Аманда (20)"
        }[lang];
        elder = {
          ID: "Nenek Kartini (75)",
          EN: "Grandma Kartini (75)",
          ZH: "卡蒂尼奶奶 (75)",
          FR: "Grand-mère Kartini (75)",
          RU: "Бабушка Картини (75)"
        }[lang];
        quote = {
          ID: "Merajut itu bukan sekadar menggabungkan benang, Vina. Itu latihan menjinakkan emosi kita. Kalau sedang marah, tarikan benangnya pasti terlalu kencang dan putus.",
          EN: "Knitting is not just combining yarn, Vina. It is an exercise in taming our emotions. If you are angry, the pull of the yarn will definitely be too tight and break.",
          ZH: "编织不仅仅是组合纱线，维纳。这是驯服我们情绪的一种练习。如果你生气，线的拉力肯定会太紧而断裂。",
          FR: "Le tricot ne consiste pas seulement à assembler du fil, Vina. C'est un exercice pour apprivoiser nos émotions. Si tu es en colère, la tension sur le fil sera certainement toute forte et il se cassera.",
          RU: "Вязание — это не просто соединение нитей, Вина. Это упражнение по укрощению наших эмоций. Если ты злишься, натяжение нити обязательно будет слишком сильным, и она порвется."
        }[lang];
        story = {
          ID: "Vina yang memiliki tempramen mudah cemas belajar filosofi hidup tenang melalui hobi merajut dari penjelasan langkah-demi-langkah Nenek Kartini via panggilan video.",
          EN: "Vina, who has an easily anxious temperament, learned the philosophy of a calm life through the hobby of knitting from Grandma Kartini's step-by-step explanation via video call.",
          ZH: "性格容易焦虑的维纳，通过视频通话听卡蒂尼奶奶一步步讲解，从编织兴趣中学习到了平静生活的哲学。",
          FR: "Vina, de tempérament facilement anxieux, a appris la philosophie d'une vie calme grâce au tricot grâce aux explications étape par étape de Grand-mère Kartini via appel vidéo.",
          RU: "Вина, по природе своей склонная к тревожности, научилась философии спокойной жизни благодаря вязанию по пошаговым инструкциям бабушки Картини во время видеозвонка."
        }[lang];
      }

      return {
        ...item,
        title,
        volunteer,
        elder,
        quote,
        story,
        translatedTopic: getTranslatedTopic(item.topicKey)
      };
    });
  };

  const topics = ["Semua", "Sejarah", "Kuliner", "Inspirasi", "Nasihat"];
  const translatedStories = getTranslatedStories();

  // Gabungkan cerita bawaan dan cerita kustom dari localStorage
  const allStories = [
    ...customStories.map(s => ({ ...s, translatedTopic: getTranslatedTopic(s.topicKey) })),
    ...translatedStories
  ];

  const filteredStories = activeTopic === "Semua"
    ? allStories
    : allStories.filter((item) => item.topicKey === activeTopic);

  return (
    <div className="min-h-screen bg-relawan-bg flex flex-col font-sans selection:bg-relawan-primary selection:text-white">
      <title>{lang === "ID" ? "Galeri Cerita - GenBridge" : "Story Gallery - GenBridge"}</title>
      <Navbar />
      <PageHero badge={t("gallery_badge")} title={t("gallery_title")} description={t("gallery_desc")} accent="lansia" />

      <main className="max-w-7xl mx-auto px-6 md:px-12 py-12 w-full flex-grow space-y-8">;
        
        {/* Filter Topic Tabs */}
        <div className="flex items-center justify-between border-b border-slate-200/80 pb-6 flex-wrap gap-4">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4 text-slate-500" />
              <span className="text-xs font-medium text-slate-800">{t("gallery_filter_lbl")}</span>
            </div>
            <button
              onClick={() => setShowAddModal(true)}
              className="bg-relawan-primary hover:bg-relawan-primary-hover text-white font-bold text-xs py-2 px-4 rounded-xl shadow-md transition-all inline-flex items-center gap-2 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>{lang === "ID" ? "BAGIKAN MOMEN BARU" : "SHARE NEW MOMENT"}</span>
            </button>
          </div>

          <div className="flex flex-wrap gap-2">
            {topics.map((topic) => (
              <button
                key={topic}
                onClick={() => setActiveTopic(topic)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                  activeTopic === topic
                    ? "bg-relawan-primary text-white"
                    : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                }`}
              >
                {getTranslatedTopic(topic)}
              </button>
            ))}
          </div>
        </div>

        {/* Stories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredStories.map((story) => {
            const hasLiked = likedStories.includes(story.id);
            return (
              <div
                key={story.id}
                className={`group flex flex-col justify-between p-6 md:p-8 rounded-[2rem] border shadow-lg bg-gradient-to-br backdrop-blur-sm transition-all hover:-translate-y-1 hover:shadow-xl ${story.colorClass}`}
              >
                <div className="space-y-6">
                  {/* Category and Quote Header */}
                  <div className="flex justify-between items-center">
                    <span className="rounded-full bg-slate-100 px-3 py-1 text-[10px] font-medium uppercase tracking-wide text-slate-700">
                      {story.translatedTopic}
                    </span>
                    <Smile className="w-5 h-5 text-orange-550 opacity-60 group-hover:opacity-100 transition-opacity" />
                  </div>

                  {story.image && (
                    <div className="relative w-full h-44 rounded-2xl overflow-hidden shadow-sm border border-black/5 bg-slate-100">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={story.image} alt={story.title} className="w-full h-full object-cover" />
                    </div>
                  )}

                  {/* Quote block */}
                  <blockquote className="border-l-4 border-l-orange-550 pl-4 py-1">
                    <p className="text-xs font-bold text-slate-850 leading-relaxed italic">
                      &ldquo;{story.quote}&rdquo;
                    </p>
                  </blockquote>

                  {/* Title & Long Story */}
                  <div className="space-y-2">
                    <h3 className="font-display text-lg font-semibold leading-tight text-slate-900">
                      {story.title}
                    </h3>
                    <p className="text-slate-600 text-xs leading-relaxed font-semibold text-justify">
                      {story.story}
                    </p>
                  </div>
                </div>

                {/* Footer of Card: Names & Actions */}
                <div className="pt-6 mt-6 border-t border-slate-200/60 flex items-center justify-between">
                  <div className="text-[10px] font-semibold text-slate-500">
                    <p className="text-slate-900 font-extrabold">{story.elder}</p>
                    <p className="mt-0.5">{t("gallery_story_with")} {story.volunteer}</p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => toggleLike(story.id)}
                      className={`p-2.5 rounded-full transition-all cursor-pointer ${
                        hasLiked
                          ? "bg-rose-50 text-rose-600 border border-rose-200"
                          : "bg-white border border-slate-200 text-slate-650 hover:bg-slate-50"
                      }`}
                      title={hasLiked ? "Batal Suka" : "Sukai Cerita"}
                    >
                      <Heart className={`w-3.5 h-3.5 ${hasLiked ? "fill-rose-500 text-rose-500" : ""}`} />
                    </button>
                    <button
                      onClick={() => {
                        navigator.clipboard.writeText(window.location.href + "?story=" + story.id);
                        alert(t("gallery_toast_copied"));
                      }}
                      className="p-2.5 rounded-full bg-white border border-slate-200 text-slate-650 hover:bg-slate-50 transition-all cursor-pointer"
                      title={t("gallery_btn_share")}
                    >
                      <Share2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </main>

      {/* MODAL TAMBAH MOMEN BARU */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-6 animate-fade-in">
          <div className="bg-white/95 backdrop-blur-md relative max-h-[90vh] w-full max-w-xl overflow-y-auto p-8 rounded-3xl border border-slate-200/60 shadow-2xl">
            <button
              onClick={() => setShowAddModal(false)}
              className="absolute top-6 right-6 p-2 text-slate-405 hover:text-slate-655 hover:bg-slate-55 rounded-xl transition-all cursor-pointer border-0"
            >
              <X className="w-6 h-6" />
            </button>

            <h2 className="mb-2 font-display text-xl font-semibold text-slate-900">
              {lang === "ID" ? "✍️ Bagikan Momen Cerita Baru" : "✍️ Share New Story Moment"}
            </h2>
            <p className="text-xs font-semibold text-slate-550 mb-6">
              {lang === "ID" 
                ? "Tulis kisah hangat atau pelajaran bijak yang didapatkan dari obrolan antargenerasi." 
                : "Write a warm story or wise lesson learned from the intergenerational conversation."}
            </p>

            <form onSubmit={handleAddStory} className="space-y-4 text-xs font-bold text-slate-700">
              {/* Nama Lansia & Relawan */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block mb-1.5" htmlFor="form-elder-name">
                    {lang === "ID" ? "Nama Lansia (Wajib):" : "Elderly Name (Required):"}
                  </label>
                  <input
                    type="text"
                    id="form-elder-name"
                    value={elderName}
                    onChange={(e) => setElderName(e.target.value)}
                    placeholder={lang === "ID" ? "Contoh: Nenek Aminah" : "e.g. Grandma Aminah"}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl p-3 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-relawan-primary text-slate-800"
                    required
                  />
                </div>
                <div>
                  <label className="block mb-1.5" htmlFor="form-elder-age">
                    {lang === "ID" ? "Usia Lansia (Opsional):" : "Elderly Age (Optional):"}
                  </label>
                  <input
                    type="number"
                    id="form-elder-age"
                    value={elderAge}
                    onChange={(e) => setElderAge(e.target.value)}
                    placeholder="72"
                    className="w-full bg-slate-55/60 border border-slate-300 rounded-xl p-3 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-relawan-primary text-slate-800"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block mb-1.5" htmlFor="form-volunteer-name">
                    {lang === "ID" ? "Nama Relawan (Wajib):" : "Volunteer Name (Required):"}
                  </label>
                  <input
                    type="text"
                    id="form-volunteer-name"
                    value={volunteerName}
                    onChange={(e) => setVolunteerName(e.target.value)}
                    placeholder={lang === "ID" ? "Contoh: Salsa" : "e.g. Salsa"}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl p-3 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-relawan-primary text-slate-800"
                    required
                  />
                </div>
                <div>
                  <label className="block mb-1.5" htmlFor="form-volunteer-age">
                    {lang === "ID" ? "Usia Relawan (Opsional):" : "Volunteer Age (Optional):"}
                  </label>
                  <input
                    type="number"
                    id="form-volunteer-age"
                    value={volunteerAge}
                    onChange={(e) => setVolunteerAge(e.target.value)}
                    placeholder="21"
                    className="w-full bg-slate-55/60 border border-slate-300 rounded-xl p-3 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-relawan-primary text-slate-800"
                  />
                </div>
              </div>

              {/* Pilihan Topik/Kategori */}
              <div>
                <label className="block mb-1.5">
                  {lang === "ID" ? "Topik / Kategori Kisah:" : "Story Topic / Category:"}
                </label>
                <div className="flex gap-2 flex-wrap">
                  {["Sejarah", "Kuliner", "Inspirasi", "Nasihat"].map((tKey) => (
                    <button
                      key={tKey}
                      type="button"
                      onClick={() => setTopicKey(tKey)}
                      className={`px-4 py-2 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                        topicKey === tKey
                          ? "bg-slate-900 border-slate-900 text-white shadow-sm"
                          : "bg-white border-slate-200 text-slate-650 hover:bg-slate-50"
                      }`}
                    >
                      {getTranslatedTopic(tKey)}
                    </button>
                  ))}
                </div>
              </div>

              {/* Judul */}
              <div>
                <label className="block mb-1.5" htmlFor="form-title">
                  {lang === "ID" ? "Judul Kisah (Wajib):" : "Story Title (Required):"}
                </label>
                <input
                  type="text"
                  id="form-title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder={lang === "ID" ? "Contoh: Belajar Merajut Sabar & Benang" : "e.g. Learning to Knit Patience & Yarn"}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl p-3 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-relawan-primary text-slate-800"
                  required
                />
              </div>

              {/* Kutipan / Quote */}
              <div>
                <label className="block mb-1.5" htmlFor="form-quote">
                  {lang === "ID" ? "Pelajaran Bijak / Kutipan Menarik (Wajib):" : "Wise Lesson / Quote (Required):"}
                </label>
                <input
                  type="text"
                  id="form-quote"
                  value={quote}
                  onChange={(e) => setQuote(e.target.value)}
                  placeholder={lang === "ID" ? "Contoh: Merajut itu bukan sekadar menggabungkan benang, melainkan menjinakkan emosi." : "e.g. Knitting is not just combining yarn, but taming emotions."}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl p-3 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-relawan-primary text-slate-800"
                  required
                />
              </div>

              {/* Kisah Lengkap */}
              <div>
                <label className="block mb-1.5" htmlFor="form-story">
                  {lang === "ID" ? "Cerita / Kisah Selengkapnya (Wajib):" : "Full Story Content (Required):"}
                </label>
                <textarea
                  id="form-story"
                  value={storyText}
                  onChange={(e) => setStoryText(e.target.value)}
                  placeholder={lang === "ID" ? "Deskripsikan bagaimana obrolan berjalan, apa yang dipelajari, dan kesan Anda..." : "Describe how the talk went, what was learned, and your impressions..."}
                  rows="3"
                  className="w-full bg-slate-55/60 border border-slate-300 rounded-xl p-3 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-relawan-primary text-slate-800 leading-relaxed"
                  required
                />
              </div>

              {/* Tempat Upload Foto */}
              <div>
                <label className="block mb-1.5">
                  {lang === "ID" ? "Unggah Foto Momen (Opsional, Maks 1MB):" : "Upload Moment Photo (Optional, Max 1MB):"}
                </label>
                <div className="flex items-center gap-4">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="hidden"
                    id="form-image-upload"
                  />
                  <label
                    htmlFor="form-image-upload"
                    className="bg-slate-100 hover:bg-slate-200 border border-slate-350 text-slate-700 font-bold text-xs py-2.5 px-4 rounded-xl cursor-pointer transition-all active:scale-95 flex items-center gap-1.5 font-sans"
                  >
                    📷 <span>{lang === "ID" ? "Pilih Berkas Foto" : "Choose Photo File"}</span>
                  </label>
                  {image && (
                    <div className="relative w-14 h-14 rounded-xl overflow-hidden border border-slate-250 shadow-sm flex-shrink-0">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={image} alt="Preview" className="w-full h-full object-cover" />
                      <button
                        type="button"
                        onClick={() => setImage("")}
                        className="absolute top-0 right-0 bg-red-600 hover:bg-red-750 text-white rounded-bl-lg p-0.5 text-[9px] font-black leading-none border-0 cursor-pointer"
                        title={lang === "ID" ? "Hapus Foto" : "Delete Photo"}
                      >
                        ✕
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4 pt-3">
                <button
                  type="submit"
                  className="flex-1 bg-relawan-primary hover:bg-relawan-primary-hover text-white py-3.5 px-6 rounded-xl font-bold text-sm shadow-md active:scale-98 transition-all cursor-pointer"
                >
                  {lang === "ID" ? "Bagikan ke Galeri" : "Share to Gallery"}
                </button>
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="bg-white hover:bg-slate-55 text-slate-700 py-3.5 px-6 rounded-xl border border-slate-300 font-bold text-sm shadow-sm active:scale-98 transition-all cursor-pointer"
                >
                  {lang === "ID" ? "Batal" : "Cancel"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Footer */}
      <PageFooter />
    </div>
  );
}
