import React, { useState, useEffect, useRef } from "react";

export default function App() {
  /* ========================= LESSON DATA ========================= */

  const lessons = {
    Japanese: [
      {
        word: "こんにちは",
        romaji: "Konnichiwa",
        correct: "Hello",
        category: "Greetings",
        question: "What does this mean?",
        sentence: "こんにちは、元気ですか？",
        sentenceTranslation: "Hello, how are you?",
      },
      {
        word: "おはよう",
        romaji: "Ohayou",
        correct: "Good Morning",
        category: "Greetings",
        question: "Choose the correct greeting",
        sentence: "おはようございます！",
        sentenceTranslation: "Good morning!",
      },
      {
        word: "こんばんは",
        romaji: "Konbanwa",
        correct: "Good Evening",
        category: "Greetings",
        question: "Translate this greeting",
        sentence: "こんばんは、今日はどうですか？",
        sentenceTranslation: "Good evening, how are you today?",
      },
      {
        word: "ありがとう",
        romaji: "Arigatou",
        correct: "Thank You",
        category: "Politeness",
        question: "What does this phrase mean?",
        sentence: "助けてくれてありがとう。",
        sentenceTranslation: "Thank you for helping me.",
      },
      {
        word: "すみません",
        romaji: "Sumimasen",
        correct: "Excuse Me",
        category: "Politeness",
        question: "Choose the correct meaning",
        sentence: "すみません、駅はどこですか？",
        sentenceTranslation: "Excuse me, where is the station?",
      },
      {
        word: "水",
        romaji: "Mizu",
        correct: "Water",
        category: "Food",
        question: "Choose the correct meaning",
        sentence: "私は水を飲みます。",
        sentenceTranslation: "I drink water.",
      },
      {
        word: "猫",
        romaji: "Neko",
        correct: "Cat",
        category: "Animals",
        question: "What animal is this?",
        sentence: "猫が好きです。",
        sentenceTranslation: "I like cats.",
      },
      {
        word: "友達",
        romaji: "Tomodachi",
        correct: "Friend",
        category: "Family & People",
        question: "Translate this word",
        sentence: "彼は私の友達です。",
        sentenceTranslation: "He is my friend.",
      },
      {
        word: "犬",
        romaji: "Inu",
        correct: "Dog",
        category: "Animals",
        question: "What animal is this?",
        sentence: "犬が走っています。",
        sentenceTranslation: "The dog is running.",
      },

      {
        word: "鳥",
        romaji: "Tori",
        correct: "Bird",
        category: "Animals",
        question: "Translate this animal",
        sentence: "鳥が空を飛んでいます。",
        sentenceTranslation: "The bird is flying in the sky.",
      },
      {
        word: "ご飯",
        romaji: "Gohan",
        correct: "Rice",
        category: "Food",
        question: "What food is this?",
        sentence: "私はご飯を食べます。",
        sentenceTranslation: "I eat rice.",
      },

      {
        word: "りんご",
        romaji: "Ringo",
        correct: "Apple",
        category: "Food",
        question: "Translate this fruit",
        sentence: "りんごは美味しいです。",
        sentenceTranslation: "Apples are delicious.",
      },
      {
        word: "母",
        romaji: "Haha",
        correct: "Mother",
        category: "Family & People",
        question: "Who is this family member?",
        sentence: "私の母です。",
        sentenceTranslation: "She is my mother.",
      },

      {
        word: "父",
        romaji: "Chichi",
        correct: "Father",
        category: "Family & People",
        question: "Translate this family member",
        sentence: "私の父です。",
        sentenceTranslation: "He is my father.",
      },

      {
        word: "兄",
        romaji: "Ani",
        correct: "Older Brother",
        category: "Family & People",
        question: "Who is this family member?",
        sentence: "私の兄は大学生です。",
        sentenceTranslation: "My older brother is a college student.",
      },

      {
        word: "妹",
        romaji: "Imouto",
        correct: "Younger Sister",
        category: "Family & People",
        question: "Translate this family member",
        sentence: "私の妹は高校生です。",
        sentenceTranslation: "My younger sister is a high school student.",
      },

      {
        word: "うさぎ",
        romaji: "Usagi",
        correct: "Rabbit",
        category: "Animals",
        question: "What animal is this?",
        sentence: "ウサギが好きです。",
        sentenceTranslation: "I like rabbits.",
      }
    ],
  };

  const hiragana = [
  ["あ","a"], ["い","i"], ["う","u"], ["え","e"], ["お","o"],
  ["か","ka"], ["き","ki"], ["く","ku"], ["け","ke"], ["こ","ko"],
  ["さ","sa"], ["し","shi"], ["す","su"], ["せ","se"], ["そ","so"],
  ["た","ta"], ["ち","chi"], ["つ","tsu"], ["て","te"], ["と","to"],
  ["な","na"], ["に","ni"], ["ぬ","nu"], ["ね","ne"], ["の","no"],
  ["は","ha"], ["ひ","hi"], ["ふ","fu"], ["へ","he"], ["ほ","ho"],
  ["ま","ma"], ["み","mi"], ["む","mu"], ["め","me"], ["も","mo"],
  ["や","ya"], ["",""],     ["ゆ","yu"], ["",""], ["よ","yo"],
  ["ら","ra"], ["り","ri"], ["る","ru"], ["れ","re"], ["ろ","ro"],
  ["わ","wa"], ["",""],["",""], ["",""],["を","wo"],
  ["ん","n"],
  ];

  const katakana = [
  ["ア","a"], ["イ","i"], ["ウ","u"], ["エ","e"], ["オ","o"],
  ["カ","ka"], ["キ","ki"], ["ク","ku"], ["ケ","ke"], ["コ","ko"],
  ["サ","sa"], ["シ","shi"], ["ス","su"], ["セ","se"], ["ソ","so"],
  ["タ","ta"], ["チ","chi"], ["ツ","tsu"], ["テ","te"], ["ト","to"],
  ["ナ","na"], ["ニ","ni"], ["ヌ","nu"], ["ネ","ne"], ["ノ","no"],
  ["ハ","ha"], ["ヒ","hi"], ["フ","fu"], ["ヘ","he"], ["ほ","ho"],
  ["ま","ma"], ["ミ","mi"], ["ム","mu"], ["メ","me"], ["モ","mo"],
  ["ヤ","ya"], ["",""],     ["ユ","yu"], ["",""], ["ヨ","yo"],
  ["ラ","ra"], ["リ","ri"], ["ル","ru"], ["レ","re"], ["ロ","ro"],
  ["ワ","wa"], ["",""], ["",""], ["",""], ["ヲ","wo"],
  ["ン","n"],
  ];

  /* ========================= STATES ========================= */

  const [darkMode, setDarkMode] = useState(true);
  const [xp, setXp] = useState(0);
  const [streak, setStreak] = useState(0);

  const [questionIndex, setQuestionIndex] =
    useState(0);

  const [feedback, setFeedback] = useState("");
  const [selectedAnswer, setSelectedAnswer] =
    useState("");

  const [activeGame, setActiveGame] =
    useState(null);


  const [listeningQuestion, setListeningQuestion] =
    useState(null);

  const [speakingResult, setSpeakingResult] =
    useState("");

  const [learningMode, setLearningMode] =
    useState(false);

  const [homeMode, setHomeMode] =
    useState(true);

  const recognitionRef = useRef(null);

  const [showRomaji, setShowRomaji] =
    useState(true);
  
  const [correctAnswers, setCorrectAnswers] =
    useState(0);

  const [totalAnswers, setTotalAnswers] =
    useState(0);

  const [showKanaChart, setShowKanaChart] =
  useState(false);

  const [selectedCategory, setSelectedCategory] =
  useState("All");

  
  /* ========================= CURRENT LESSON ========================= */

  const currentLessons =
  selectedCategory === "All"
    ? lessons.Japanese
    : lessons.Japanese.filter(
        (lesson) =>
          lesson.category ===
          selectedCategory
      );

  const currentLesson =
    currentLessons[
      questionIndex % currentLessons.length
    ];

  const progress =
  ((questionIndex + 1) /
    currentLessons.length) *
  100;
  const level =
  Math.floor(xp / 100) + 1;

  const accuracy =
    totalAnswers === 0
      ? 0
      : Math.round(
          (correctAnswers /
            totalAnswers) *
            100
        );
  const categories = ["All",
  "Greetings",
  "Politeness",
  "Animals",
  "Food",
  "Family & People",]


  /* ========================= DYNAMIC OPTIONS ========================= */

  const generateOptions = () => {
    const allAnswers = currentLessons.map(
      (lesson) => lesson.correct
    );

    const wrongAnswers = allAnswers.filter(
      (answer) => answer !== currentLesson.correct
    );

    const shuffledWrong = [...wrongAnswers].sort(
      () => Math.random() - 0.5
    );

    const selectedWrong =
      shuffledWrong.slice(0, 3);

    const finalOptions = [
      currentLesson.correct,
      ...selectedWrong,
    ];

    return finalOptions.sort(
      () => Math.random() - 0.5
    );
  };

  /* ========================= SPEECH ========================= */

  const speak = (text) => {
    if (!window.speechSynthesis) {
      alert("Speech not supported");
      return;
    }

    window.speechSynthesis.cancel();

    const utterance =
      new SpeechSynthesisUtterance(text);

    utterance.lang = "ja-JP";

    utterance.rate = 0.9;
    utterance.pitch = 1;

    window.speechSynthesis.speak(utterance);
  };

  /* ========================= ANSWERS ========================= */

  const handleAnswer = (option) => {
    setSelectedAnswer(option);

    setTotalAnswers((prev) => prev + 1);

if (option === currentLesson.correct) {
  setCorrectAnswers((prev) => prev + 1);

  setXp((prev) => prev + 10);

  setFeedback("🎉 Correct! +10 XP");
} else {
  setFeedback(
    `❌ Wrong! Correct answer: ${currentLesson.correct}`
  );
}

    setTimeout(() => {
  setSelectedAnswer("");
  setFeedback("");
  setQuestionIndex((prev) => prev + 1);
}, 2500);
  };


  
  

  /* ========================= LISTENING GAME ========================= */

  const generateListeningQuestion = () => {
    const lesson =
      lessons.Japanese[
        Math.floor(
          Math.random() *
            lessons.Japanese.length
        )
      ];

    const allAnswers =
      lessons.Japanese.map(
        (item) => item.correct
      );

    const wrongAnswers = allAnswers.filter(
      (answer) => answer !== lesson.correct
    );

    const shuffledWrong = [...wrongAnswers].sort(
      () => Math.random() - 0.5
    );

    const options = [
      lesson.correct,
      ...shuffledWrong.slice(0, 3),
    ].sort(() => Math.random() - 0.5);

    setListeningQuestion({
      word: lesson.word,
      correct: lesson.correct,
      options,
    });
  };

  /* ========================= SPEAKING ========================= */

  const startSpeechRecognition = () => {
    const SpeechRecognition =
      window.SpeechRecognition ||
      window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("Speech recognition not supported");
      return;
    }

    const recognition = new SpeechRecognition();

    recognition.lang = "ja-JP";

    recognition.start();

    recognition.onresult = (event) => {
      const transcript =
        event.results[0][0].transcript.toLowerCase();

      if (
        transcript.includes(
          currentLesson.word.toLowerCase()
        )
      ) {
        setXp((prev) => prev + 25);

        setSpeakingResult(
          "🎉 Excellent Pronunciation! +25 XP"
        );
      } else {
        setSpeakingResult(
          `❌ You said: "${transcript}"`
        );
      }
    };

    recognition.onerror = () => {
      setSpeakingResult(
        "❌ Microphone access denied"
      );
    };

    recognitionRef.current = recognition;
  };
  /* ========================= HOME PAGE ========================= */

if (homeMode) {
  return (
    <GameWrapper darkMode={darkMode}>
      <GameCard darkMode={darkMode}>
        <h1
          style={{
            fontSize: 60,
            marginBottom: 10,
          }}
        >
          🌍 WordWings
        </h1>

        <p
          style={{
            fontSize: 22,
            marginBottom: 40,
          }}
        >
          Learn Japanese interactively
        </p>

        <PrimaryButton
          color="#58cc02"
          onClick={() => {
            setQuestionIndex(0);
            setLearningMode(true);
            setHomeMode(false);
          }}
        >
          📘 Learn Japanese
        </PrimaryButton>

        <PrimaryButton
          color="#1cb0f6"
          onClick={() => {
            setQuestionIndex(0);
            setLearningMode(false);
            setHomeMode(false);
          }}
        >
          🎯 Practice Japanese
        </PrimaryButton>
      </GameCard>
    </GameWrapper>
  );
}
  if (showKanaChart) {
  return (
    <GameWrapper darkMode={darkMode}>
      <button
  onClick={() =>
    setShowKanaChart(false)
  }
  style={{
    border: "none",
    padding: "14px 22px",
    borderRadius: 16,
    cursor: "pointer",
    marginBottom: 30,
    fontWeight: "bold",
    background: "#58cc02",
    color: "white",
  }}
>
  ← Back
</button>

      <GameCard darkMode={darkMode}>
        <h1>📖 Japanese Kana Chart</h1>

<div
  style={{
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: 30,
    marginTop: 30,
  }}
>
  {/* HIRAGANA */}

  <div
    style={{
      borderRight: darkMode
        ? "2px solid #374151"
        : "2px solid #d1d5db",
      paddingRight:20,
    }}
  >
    <h2>Hiragana</h2>

    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(5,1fr)",
        gap: 8,
      }}
    >
      {hiragana.map(([kana, romaji], index) => (
        <div
          key={index}
          onClick={() => kana && speak(kana)}
          style={{
            padding: 8,
            borderRadius: 10,
            background: darkMode
              ? "#111827"
              : "#f3f4f6",
            cursor: kana ? "pointer" : "default",
            textAlign: "center",
            minHeight: 60,
          }}
        >
          <div
            style={{
              fontSize: 24,
              fontWeight: "bold",
            }}
          >
            {kana}
          </div>

          <div
            style={{
              fontSize: 12,
              color: "#1cb0f6",
            }}
          >
            {romaji}
          </div>
        </div>
      ))}
    </div>
  </div>

  {/* KATAKANA */}

  <div
    style={{
      paddingLeft: 20,
    }}
  >
    <h2>Katakana</h2>

    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(5,1fr)",
        gap: 8,
      }}
    >
      {katakana.map(([kana, romaji], index) => (
        <div
          key={index}
          onClick={() => kana && speak(kana)}
          style={{
            padding: 8,
            borderRadius: 10,
            background: darkMode
              ? "#111827"
              : "#f3f4f6",
            cursor: kana ? "pointer" : "default",
            textAlign: "center",
            minHeight: 60,
          }}
        >
          <div
            style={{
              fontSize: 24,
              fontWeight: "bold",
            }}
          >
            {kana}
          </div>

          <div
            style={{
              fontSize: 12,
              color: "#1cb0f6",
            }}
          >
            {romaji}
          </div>
        </div>
      ))}
    </div>
  </div>
</div>
      </GameCard>
    </GameWrapper>
  );
}
 
  /* ========================= LISTENING PAGE ========================= */

  if (activeGame === "listening") {
    return (
      <GameWrapper darkMode={darkMode}>
        <BackButton
          setActiveGame={setActiveGame}
          setHomeMode={setHomeMode}
        />

        <GameCard darkMode={darkMode}>
          <h1>🎧 Listening Challenge</h1>

          <PrimaryButton
            color="#8b5cf6"
            onClick={() =>
              speak(listeningQuestion?.word)
            }
          >
            🔊 Play Audio
          </PrimaryButton>

          <Grid>
            {listeningQuestion?.options.map(
              (option) => (
                <OptionButton
                  key={option}
                  darkMode={darkMode}
                  onClick={() => {
                    if (
                      option ===
                      listeningQuestion.correct
                    ) {
                      setXp((prev) => prev + 12);

                      setFeedback(
                        "🎧 Correct! +12 XP"
                      );
                    } else {
                      setFeedback("❌ Try Again");
                    }

                    setTimeout(() => {
                      generateListeningQuestion();
                    }, 1000);
                  }}
                >
                  {option}
                </OptionButton>
              )
            )}
          </Grid>

          <h2>{feedback}</h2>
        </GameCard>
      </GameWrapper>
    );
  }

  /* ========================= SPEAKING PAGE ========================= */

  if (activeGame === "speaking") {
    return (
      <GameWrapper darkMode={darkMode}>
        <BackButton
          setActiveGame={setActiveGame}
          setHomeMode={setHomeMode}
        />

        <GameCard darkMode={darkMode}>
          <h1>🎤 Pronunciation Practice</h1>

          <h1 style={{ fontSize: 60 }}>
            {currentLesson.word}
          </h1>

          <PrimaryButton
            color="#22c55e"
            onClick={() =>
              speak(currentLesson.word)
            }
          >
            🔊 Hear Pronunciation
          </PrimaryButton>
          

          <PrimaryButton
            color="#1cb0f6"
            onClick={startSpeechRecognition}
          >
            🎤 Start Speaking
          </PrimaryButton>

          <h2>{speakingResult}</h2>
        </GameCard>
      </GameWrapper>
    );
  }

  /* ========================= LEARNING MODE ========================= */

  if (learningMode) {
  return (
    <GameWrapper darkMode={darkMode}>
      <GameCard darkMode={darkMode}>
        

       <div
  style={{
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  }}
>
  <h1
    style={{
      margin: 0,
    }}
  >
    📘 Learning Mode
  </h1>

  <button
    onClick={() =>
      setShowRomaji(!showRomaji)
    }
    style={{
      border: "none",
      padding: "10px 18px",
      borderRadius: 12,
      cursor: "pointer",
      background: "#7c3aed",
      color: "white",
      fontWeight: "bold",
    }}
  >
    {showRomaji
      ? "🙈 Hide Romaji"
      : "👀 Show Romaji"}
  </button>
</div>
        

        <p>
          Word {questionIndex + 1} of{" "}
          {currentLessons.length}
        </p>

        <div
          style={{
            width: "100%",
            height: 12,
            background: "#374151",
            borderRadius: 999,
            marginBottom: 20,
          }}
        >
          <div
            style={{
              width: `${progress}%`,
              height: "100%",
              background: "#58cc02",
              borderRadius: 999,
            }}
          />
        </div>
        <p
        style={{
          color: "#fffffff7",
          fontWeight: "bold",
          fontSize: 28,
          padding: "8px 16px",
          borderRadius: 12,
          background: "#111827",
          display: "inline-block",
          marginBottom: 1,
        }}
        >
        {currentLesson.category}
      </p>
      <p>  
      </p>

        <h1 style={{ fontSize: 70, padding: "8px 20px", borderRadius: 20, background: darkMode ? "#374151" : "#d1d5db" ,display: "inline-block", marginBottom: 50}}>
          {currentLesson.word}
        </h1>
        <p></p>
        <PrimaryButton
            color="#1cb0f6"
            onClick={() =>
              speak(currentLesson.word)
            }
          >
            🔊 Hear Pronunciation
          </PrimaryButton>
          <p></p>
        <div style={{color: "#fffffff7",
          fontWeight: "bold",          padding: "8px 16px",
          borderRadius: 12,
          background: showRomaji ? "#111827" : "transparent",
          
          
        }}>
        {showRomaji && (
        <h2
          style={{
            color: "#1cb0f6",
            
          }}
        >
          {currentLesson.romaji}
        </h2>
        )}
          {showRomaji && (
        <h2>
          {currentLesson.correct}
        </h2>
      )}
          </div>
          <p style={{ fontWeight: "bold", fontSize: 24, textAlign: "left", marginBottom:-10 }}>Example:</p>

          <div
          style={{
            marginTop: 20,
            padding: 15,
            borderRadius: 15,
            background: darkMode
              ? "#111827"
              : "#f3f4f6",
          }}
        >
          <p style={{ fontSize: 20 }}>
            {currentLesson.sentence}
          </p>

          {showRomaji && (
  <p
    style={{
      fontSize: 18,
      opacity: 0.8,
      fontStyle: "italic",
    }}
  >
    {currentLesson.sentenceTranslation}
  </p>
)}
        </div>

        

          <PrimaryButton
            color="#22c55e"
            onClick={() =>
              speak(currentLesson.sentence)
            }
          >
            🗣️ Hear Sentence
          </PrimaryButton>

          

          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: 15,
              marginTop: 30,
              flexWrap: "wrap",
            }}
          >
            <PrimaryButton
              color="#ef4444"
              onClick={() => {
                if (questionIndex > 0) {
                  setQuestionIndex(
                    questionIndex - 1
                  );
                }
              }}
            >
              ⬅ Previous
            </PrimaryButton>

            <PrimaryButton
              color="#58cc02"
              onClick={() => {
                if (
                  questionIndex <
                  currentLessons.length - 1
                ) {
                  setQuestionIndex(
                    questionIndex + 1
                  );
                }
              }}
            >
              Next ➡
            </PrimaryButton>

            <PrimaryButton
              color="#1cb0f6"
              onClick={() => {
                setQuestionIndex(0);
                setLearningMode(false);
                setHomeMode(true);
              }}
            >
              🎯 Start Quiz
            </PrimaryButton>
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: 10,
              marginTop: 30,
              flexWrap: "wrap",
            }}
>
        {currentLessons.map((_, index) => (
            <button
              key={index}
              onClick={() =>
                setQuestionIndex(index)
              }
              style={{
                width: 45,
                height: 45,
                borderRadius: "50%",
                border: "none",
                cursor: "pointer",
                fontWeight: "bold",
                fontSize: 18,
                background:
                  questionIndex === index
                    ? "#58cc02"
                    : darkMode
                    ? "#374151"
                    : "#d1d5db",
                color: "white",
              }}
            >
              {index + 1}
            </button>
          ))}
        </div>

        </GameCard>
      </GameWrapper>
    );
  }

  /* ========================= MAIN APP ========================= */

  return (
    <div
      style={{
        minHeight: "100vh",
        background: darkMode
          ? "#111827"
          : "linear-gradient(180deg,#ffffff,#dbeafe)",
        color: darkMode ? "white" : "#111827",
      }}
    >
      {/* HEADER */}

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "20px 40px",
          background: darkMode
            ? "#1f2937"
            : "white",
        }}
      >
        <div>
          <h1>🌍 WordWings</h1>
          
        </div>
        
        <div
  style={{
    background:
      "linear-gradient(135deg,#58cc02,#1cb0f6)",
    borderRadius: 20,
    padding: "0px 180px",
    color: "white",
    margin:-10,
    textAlign:"center",
    
  }}
>
          <h1 style={{ fontSize: 40 }}>
            Learn Japanese
          </h1>

          <p style={{ fontSize: 18 }}>
            Practice vocabulary, speaking, and
            listening.
          </p>
        </div>

        <div
          style={{
            display: "flex",
            gap: 20,
            alignItems: "center",
          }}
        >
          <button
    onClick={() =>
      setShowRomaji(!showRomaji)
    }
    style={{
      border: "none",
      padding: "12px 18px",
      borderRadius: 12,
      cursor: "pointer",
      background: "#7c3aed",
      color: "white",
      fontWeight: "bold",
    }}
  >
    {showRomaji
      ? "🙈 Hide Romaji"
      : "👀 Show Romaji"}
  </button>

          <button
            onClick={() =>
              setDarkMode(!darkMode)
            }
            style={{
              border: "none",
              padding: "12px 18px",
              borderRadius: 12,
              cursor: "pointer",
              background: "#58cc02",
              color: "white",
              fontWeight: "bold",
            }}
          >
            {darkMode ? "☀" : "🌙"}
          </button>
        </div>
      </div>

      {/* HERO */}

      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: 30,
        }}
      >
        

        {/* MAIN GRID */}

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "2fr 1fr",
            gap: 25,
          }}
        >
          {/* LESSON CARD */}

          <div
            style={{
              background: darkMode
                ? "#1f2937"
                : "white",
              borderRadius: 30,
              padding: 35,
            }}
          >
            <h2>Lesson</h2>
            <div
  style={{
    display: "flex",
    gap: 10,
    flexWrap: "wrap",
    marginBottom: 20,
  }}
>
  {categories.map((category) => (
    <button
  key={category}
  onClick={() => {
    setSelectedCategory(category);
    setQuestionIndex(0);
    setFeedback("");
    setSelectedAnswer("");
  }}
  style={{
    padding: "8px 14px",
    borderRadius: 12,
    border: "none",
    cursor: "pointer",
    fontWeight: "bold",

    background:
      selectedCategory === category
        ? "#58cc02"
        : darkMode
        ? "#374151"
        : "#d1d5db",

    color: "white",
  }}
>
  {category}
</button>
  ))}
</div>  

            <div
              style={{
                background: darkMode
                  ? "#111827"
                  : "#f3f4f6",
                padding: 25,
                borderRadius: 24,
              }}
            >
              <p
  style={{
    color: "#58cc02",
    fontWeight: "bold",
    fontSize: 18,
  }}
>
  {currentLesson.category}
</p>
              <h1 style={{ fontSize: 56 }}>
  {currentLesson.word}
</h1>

{showRomaji && (
  <p
    style={{
      color: "#1cb0f6",
      fontSize: 22,
      fontWeight: "bold",
      marginTop: -10,
      marginBottom: 20,
    }}
  >
    {currentLesson.romaji}
  </p>
)}

              

              <PrimaryButton
                color="#1cb0f6"
                onClick={() =>
                  speak(currentLesson.word)
                }
              >
                🔊 Pronounce
              </PrimaryButton>

              <PrimaryButton
                color="#58cc02"
                onClick={() =>
                  speak(currentLesson.sentence)
                }
              >
                🎧 Sentence
              </PrimaryButton>
            </div>

            <h2 style={{ marginTop: 25 }}>
              {currentLesson.question}
            </h2>

            <Grid>
              {generateOptions().map(
                (option) => (
                  <button
                    key={option}
                    onClick={() =>
                      handleAnswer(option)
                    }
                    style={{
                      padding: 20,
                      borderRadius: 18,
                      border: "none",
                      cursor: "pointer",
                      fontSize: 18,
                      fontWeight: "bold",
                      
                      background:
                        selectedAnswer
                           ? option === currentLesson.correct
                             ? "#58cc02"
                             : option === selectedAnswer
                            ? "#ef4444"
                            : darkMode
                            ? "#111827"
                            : "#d1d5db"
                            : darkMode
                            ? "#111827"
                            : "#d1d5db",
                      color:
                        selectedAnswer === option
                          ? "white"
                          : darkMode
                          ? "white"
                          : "black",
                    }}
                  >
                    {option}
                  </button>
                )
              )}
            </Grid>

            <h2>{feedback}</h2>
          </div>

          {/* SIDEBAR */}

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 25,
            }}
          >
            <div
              style={{
                background: darkMode
                  ? "#1f2937"
                  : "white",
                borderRadius: 30,
                padding: 25,
              }}
            >
              <h2>Dashboard</h2>

<div
  style={{
    display: "flex",
    flexDirection: "column",
    gap: 10,
    marginTop: 15,
  }}
>
  <p>
    🏅 Level {level}
  </p>

  <p>
    ⭐ XP: {xp}
  </p>
  <div
  style={{
    width: "100%",
    height: 10,
    background: "#374151",
    borderRadius: 999,
  }}
>
  <div
    style={{
      width: `${xp % 100}%`,
      height: "100%",
      background: "#58cc02",
      borderRadius: 999,
    }}
  />
</div>

  <p>
    📚 Words:
    {" "}
    {currentLessons.length}
  </p>

  <p>
    🎯 Accuracy:
    {" "}
    {accuracy}%
  </p>

  <p>
    🔥 Streak:
    {" "}
    {streak}
  </p>
</div>
            </div>
            <PrimaryButton
  color="#58cc02"
  onClick={() => {
  setActiveGame(null);
  setQuestionIndex(0);
  setLearningMode(true);
}}
>
  📘 Open Learning Mode
</PrimaryButton>

            <div
              style={{
                background:
                  "linear-gradient(135deg,#7c3aed,#1cb0f6)",
                borderRadius: 30,
                padding: 25,
                color: "white",
              }}
            >
              
              <h2>Practice Modes</h2>
              <SidebarButton
  onClick={() =>
    setShowKanaChart(true)
  }
>
  📖 Kana Chart
</SidebarButton>


              <SidebarButton
                onClick={() => {
                  generateListeningQuestion();
                  setFeedback("");
                  setActiveGame("listening");
                }}
              >
                🎧 Listening Game
              </SidebarButton>

              <SidebarButton
                onClick={() => {
                  setSpeakingResult("");
                  setActiveGame("speaking");
                }}
              >
                🎤 Speaking Practice
              </SidebarButton>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ========================= REUSABLE COMPONENTS ========================= */

function GameWrapper({ children, darkMode }) {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: darkMode
          ? "#111827"
          : "#f3f4f6",
        color: darkMode ? "white" : "black",
        padding: 40,
      }}
    >
      {children}
    </div>
  );
}

function GameCard({ children, darkMode }) {
  return (
    <div
      style={{
        background: darkMode
          ? "#1f2937"
          : "white",
        borderRadius: 30,
        padding: 40,
        textAlign: "center",
      }}
    >
      {children}
    </div>
  );
}

function BackButton({
  setActiveGame,
  setHomeMode,
  }) {
  return (
    <button
      onClick={() => {
        setActiveGame(null);
        setHomeMode(true);
      }}
      style={{
        border: "none",
        padding: "14px 22px",
        borderRadius: 16,
        cursor: "pointer",
        marginBottom: 30,
        fontWeight: "bold",
        background: "#58cc02",
        color: "white",
      }}
    >
      ← Back
    </button>
  );
}

function Grid({ children }) {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: 15,
        marginTop: 20,
      }}
    >
      {children}
    </div>
  );
}

function PrimaryButton({
  children,
  onClick,
  color,
}) {
  return (
    <button
      onClick={onClick}
      style={{
        border: "none",
        padding: "16px 24px",
        borderRadius: 18,
        cursor: "pointer",
        background: color,
        color: "white",
        fontWeight: "bold",
        fontSize: 18,
        margin: 10,
      }}
    >
      {children}
    </button>
  );
}

function OptionButton({
  children,
  onClick,
  darkMode,
  selected,
  correct,
}) {
  let background = darkMode
    ? "#111827"
    : "#e5e7eb";

  let color = darkMode
    ? "white"
    : "black";

  if (selected) {
    background = correct
      ? "#58cc02"
      : "#ef4444";

    color = "white";
  }

  return (
    <button
      onClick={onClick}
      style={{
        padding: 18,
        borderRadius: 18,
        border: "none",
        cursor: "pointer",
        fontWeight: "bold",
        fontSize: 18,
        background,
        color,
        transition: "0.2s",
      }}
    >
      {children}
    </button>
  );
}

function SidebarButton({ children, onClick }) {
  return (
    <button
      onClick={onClick}
      style={{
        width: "100%",
        border: "none",
        padding: "18px 20px",
        borderRadius: 20,
        cursor: "pointer",
        fontWeight: "bold",
        marginBottom: 16,
        fontSize: 18,
        background:
          "linear-gradient(135deg,#ffffff,#f3f4f6)",
        color: "#111827",
        boxShadow: "0 6px 15px rgba(0,0,0,0.15)",
        transition: "0.3s",
      }}
      onMouseEnter={(e) => {
        e.target.style.transform = "scale(1.03)";
        e.target.style.background =
          "linear-gradient(135deg,#58cc02,#1cb0f6)";
        e.target.style.color = "white";
      }}
      onMouseLeave={(e) => {
        e.target.style.transform = "scale(1)";
        e.target.style.background =
          "linear-gradient(135deg,#ffffff,#f3f4f6)";
        e.target.style.color = "#111827";
      }}
    >
      {children}
    </button>
  );
}