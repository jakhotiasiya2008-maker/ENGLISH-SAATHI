-- ========================================================
-- ENGLISH SAATHI: Starter Curriculum Seed Data
-- 22 Lessons, 110+ Vocabulary, 30+ Sentence Patterns,
-- 10 Grammar Concepts, 10 AI Scenarios, 22+ Quizzes,
-- 10 Achievements, 4 Daily Missions
-- ========================================================

-- --- 1. LESSONS ---
INSERT INTO public.lessons (id, level, module_name, sequence_order, title_en, title_mr, title_hi, description_en, description_mr, description_hi, icon, xp_reward)
VALUES ('les_01', 'beginner', 'Module 1: Greetings & Daily Introductions', 1, 'Namaste to Hello: Daily Greetings', 'नमस्कार ते हॅलो: दैनंदिन अभिवादन', 'नमस्ते से हैलो: दैनिक अभिवादन', 'Learn how to greet people politely at different times of the day.', 'दिवसाच्या वेगवेगळ्या वेळी आदराने कसे बोलावे ते शिका.', 'दिन के अलग-अलग समय पर आदरपूर्वक अभिवादन करना सीखें।', 'Hand', 20)
ON CONFLICT (id) DO UPDATE SET
  title_en = EXCLUDED.title_en,
  title_mr = EXCLUDED.title_mr,
  title_hi = EXCLUDED.title_hi;
INSERT INTO public.lessons (id, level, module_name, sequence_order, title_en, title_mr, title_hi, description_en, description_mr, description_hi, icon, xp_reward)
VALUES ('les_02', 'beginner', 'Module 1: Greetings & Daily Introductions', 2, 'Introducing Yourself: Name & Hometown', 'स्वतःची ओळख: नाव आणि गाव', 'अपना परिचय: नाम और शहर', 'Say your name, where you are from, and what you do.', 'आपले नाव, गाव आणि आपण काय करता ते सांगायला शिका.', 'अपना नाम, शहर और आप क्या करते हैं यह बताना सीखें।', 'User', 20)
ON CONFLICT (id) DO UPDATE SET
  title_en = EXCLUDED.title_en,
  title_mr = EXCLUDED.title_mr,
  title_hi = EXCLUDED.title_hi;
INSERT INTO public.lessons (id, level, module_name, sequence_order, title_en, title_mr, title_hi, description_en, description_mr, description_hi, icon, xp_reward)
VALUES ('les_03', 'beginner', 'Module 1: Greetings & Daily Introductions', 3, 'How are you? & Friendly Replies', 'कसे आहात? आणि सोपी उत्तरे', 'आप कैसे हैं? और सहज उत्तर', 'Ask how others are doing and reply naturally like ''I am good''.', 'इतरांची विचारपूस करणे आणि ''मी मजेत आहे'' अशी उत्तरे देणे.', 'दूसरों का हालचाल पूछना और ''मैं ठीक हूँ'' जैसा उत्तर देना।', 'Smile', 20)
ON CONFLICT (id) DO UPDATE SET
  title_en = EXCLUDED.title_en,
  title_mr = EXCLUDED.title_mr,
  title_hi = EXCLUDED.title_hi;
INSERT INTO public.lessons (id, level, module_name, sequence_order, title_en, title_mr, title_hi, description_en, description_mr, description_hi, icon, xp_reward)
VALUES ('les_04', 'beginner', 'Module 1: Greetings & Daily Introductions', 4, 'Polite Words: Please, Thank You & Sorry', 'नम्र शब्द: कृपया, धन्यवाद आणि माफ करा', 'विनम्र शब्द: कृपया, धन्यवाद और माफ़ी', 'Essential polite expressions for everyday respect.', 'दररोज आदराने बोलण्यासाठी अत्यंत आवश्यक शब्द.', 'दैनिक बातचीत में आदर दिखाने वाले अनिवार्य शब्द।', 'HeartHandshake', 25)
ON CONFLICT (id) DO UPDATE SET
  title_en = EXCLUDED.title_en,
  title_mr = EXCLUDED.title_mr,
  title_hi = EXCLUDED.title_hi;
INSERT INTO public.lessons (id, level, module_name, sequence_order, title_en, title_mr, title_hi, description_en, description_mr, description_hi, icon, xp_reward)
VALUES ('les_05', 'beginner', 'Module 2: Home & Daily Routine', 5, 'Morning to Night Routine', 'सकाळपासून रात्रीपर्यंतची दिनचर्या', 'सुबह से रात तक की दिनचर्या', 'Talk about waking up, bathing, tea, and cooking.', 'उठणे, आंघोळ, चहा आणि स्वयंपाकाविषयी बोलणे शिका.', 'जागना, नहाना, चाय और भोजन के बारे में बात करें।', 'SunMedium', 20)
ON CONFLICT (id) DO UPDATE SET
  title_en = EXCLUDED.title_en,
  title_mr = EXCLUDED.title_mr,
  title_hi = EXCLUDED.title_hi;
INSERT INTO public.lessons (id, level, module_name, sequence_order, title_en, title_mr, title_hi, description_en, description_mr, description_hi, icon, xp_reward)
VALUES ('les_06', 'beginner', 'Module 2: Home & Daily Routine', 6, 'Kitchen & Meal Conversations', 'किचन आणि जेवणाचे संभाषण', 'रसोई और खाने की बातचीत', 'Words and phrases for water, tea, plates, spicy, and sweet.', 'पाणी, चहा, जेवण, तिखट आणि गोड याबद्दल बोला.', 'पानी, चाय, भोजन, तीखा और मीठे के बारे में बोलें।', 'Utensils', 20)
ON CONFLICT (id) DO UPDATE SET
  title_en = EXCLUDED.title_en,
  title_mr = EXCLUDED.title_mr,
  title_hi = EXCLUDED.title_hi;
INSERT INTO public.lessons (id, level, module_name, sequence_order, title_en, title_mr, title_hi, description_en, description_mr, description_hi, icon, xp_reward)
VALUES ('les_07', 'beginner', 'Module 2: Home & Daily Routine', 7, 'Telling Time, Days & Dates', 'वेळ, वार आणि तारीख सांगणे', 'समय, दिन और तारीख बताना', 'Ask ''What time is it?'' and talk about yesterday, today, and tomorrow.', 'वेळ किती झाली विचारणे आणि काल-आज-उद्या बद्दल बोलणे.', '''कितने बजे हैं?'' पूछना और कल, आज, परसों की बात करना।', 'Clock', 25)
ON CONFLICT (id) DO UPDATE SET
  title_en = EXCLUDED.title_en,
  title_mr = EXCLUDED.title_mr,
  title_hi = EXCLUDED.title_hi;
INSERT INTO public.lessons (id, level, module_name, sequence_order, title_en, title_mr, title_hi, description_en, description_mr, description_hi, icon, xp_reward)
VALUES ('les_08', 'beginner', 'Module 2: Home & Daily Routine', 8, 'Talking About Family Members', 'कुटुंब आणि नातेवाईकांविषयी बोलणे', 'परिवार और रिश्तेदारों की बात', 'Mother, father, brother, sister, children, and their work.', 'आई, वडील, भाऊ, बहीण आणि त्यांच्या कामाविषयी बोला.', 'माता, पिता, भाई, बहन और उनके काम के बारे में बताएं।', 'Users', 25)
ON CONFLICT (id) DO UPDATE SET
  title_en = EXCLUDED.title_en,
  title_mr = EXCLUDED.title_mr,
  title_hi = EXCLUDED.title_hi;
INSERT INTO public.lessons (id, level, module_name, sequence_order, title_en, title_mr, title_hi, description_en, description_mr, description_hi, icon, xp_reward)
VALUES ('les_09', 'elementary', 'Module 3: Market & Shopping', 9, 'At the Vegetable & Grocery Market', 'भाजी मंडई आणि किराणा दुकानात', 'सब्जी मंडी और किराने की दुकान पर', 'Ask for potatoes, onions, milk, and quantities like 1 kilo.', 'बटाटा, कांदा, दूध आणि १ किलोचे माप कसे मागावे ते शिका.', 'आलू, प्याज, दूध और 1 किलो जैसे मापों की बात करें।', 'ShoppingBag', 25)
ON CONFLICT (id) DO UPDATE SET
  title_en = EXCLUDED.title_en,
  title_mr = EXCLUDED.title_mr,
  title_hi = EXCLUDED.title_hi;
INSERT INTO public.lessons (id, level, module_name, sequence_order, title_en, title_mr, title_hi, description_en, description_mr, description_hi, icon, xp_reward)
VALUES ('les_10', 'elementary', 'Module 3: Market & Shopping', 10, 'Asking Prices & Bargaining', 'किंमत विचारणे आणि भाव करणे', 'दाम पूछना और मोलभाव करना', 'How much is this? Can you give a discount?', 'याची किंमत काय आहे? थोडं कमी करा ना म्हणायला शिका.', 'यह कितने का है? थोड़ा कम कीजिए कहना सीखें।', 'Tag', 25)
ON CONFLICT (id) DO UPDATE SET
  title_en = EXCLUDED.title_en,
  title_mr = EXCLUDED.title_mr,
  title_hi = EXCLUDED.title_hi;
INSERT INTO public.lessons (id, level, module_name, sequence_order, title_en, title_mr, title_hi, description_en, description_mr, description_hi, icon, xp_reward)
VALUES ('les_11', 'elementary', 'Module 3: Market & Shopping', 11, 'Buying Clothes & Checking Sizes', 'कपड्यांची खरेदी आणि मापे पाहणे', 'कपड़ों की खरीदारी और साइज पूछना', 'Looking for small, medium, large, colour choices, and trial room.', 'माप, रंग आणि ट्रायल रूमबद्दल सहज इंग्रजीत विचारा.', 'साइज, रंग और ट्रायल रूम के बारे में सहज पूछें।', 'Shirt', 25)
ON CONFLICT (id) DO UPDATE SET
  title_en = EXCLUDED.title_en,
  title_mr = EXCLUDED.title_mr,
  title_hi = EXCLUDED.title_hi;
INSERT INTO public.lessons (id, level, module_name, sequence_order, title_en, title_mr, title_hi, description_en, description_mr, description_hi, icon, xp_reward)
VALUES ('les_12', 'elementary', 'Module 3: Market & Shopping', 12, 'Paying With UPI, Card & Cash', 'गुगल पे/फोन पे, कार्ड आणि रोख पैसे देणे', 'UPI, कार्ड और नकद भुगतान करना', 'Do you accept Google Pay? Keep the change.', 'गुगल पे चालेल का? सुट्टे पैसे नाही, वगैरे बोलायला शिका.', 'गूगल पे चलेगा क्या? छुट्टे पैसे नहीं हैं, आदि बोलें।', 'QrCode', 30)
ON CONFLICT (id) DO UPDATE SET
  title_en = EXCLUDED.title_en,
  title_mr = EXCLUDED.title_mr,
  title_hi = EXCLUDED.title_hi;
INSERT INTO public.lessons (id, level, module_name, sequence_order, title_en, title_mr, title_hi, description_en, description_mr, description_hi, icon, xp_reward)
VALUES ('les_13', 'elementary', 'Module 4: Travel & Commute', 13, 'Auto-Rickshaw & Taxi Rides', 'रिक्षा आणि टॅक्सीमध्ये बोलणे', 'ऑटो और टैक्सी में बातचीत', 'Will you go by meter? Please drop me near the station.', 'मीटरने येणार का? स्टेशनजवळ सोडा म्हणायला शिका.', 'मीटर से चलोगे क्या? स्टेशन के पास छोड़ दीजिए।', 'Car', 25)
ON CONFLICT (id) DO UPDATE SET
  title_en = EXCLUDED.title_en,
  title_mr = EXCLUDED.title_mr,
  title_hi = EXCLUDED.title_hi;
INSERT INTO public.lessons (id, level, module_name, sequence_order, title_en, title_mr, title_hi, description_en, description_mr, description_hi, icon, xp_reward)
VALUES ('les_14', 'elementary', 'Module 4: Travel & Commute', 14, 'Asking for Street Directions', 'रस्ता विचारणे (डावीकडे, उजवीकडे, सरळ)', 'रास्ता पूछना (बाएं, दाएं, सीधा)', 'Excuse me, where is the hospital? Go straight, turn left.', 'हॉस्पिटल कुठे आहे? सरळ जा, डावीकडे वळा समजून घ्या.', 'अस्पताल कहाँ है? सीधे जाइए, बाएं मुड़िए।', 'Compass', 25)
ON CONFLICT (id) DO UPDATE SET
  title_en = EXCLUDED.title_en,
  title_mr = EXCLUDED.title_mr,
  title_hi = EXCLUDED.title_hi;
INSERT INTO public.lessons (id, level, module_name, sequence_order, title_en, title_mr, title_hi, description_en, description_mr, description_hi, icon, xp_reward)
VALUES ('les_15', 'elementary', 'Module 4: Travel & Commute', 15, 'Bus & Train Stations', 'बस आणि रेल्वे स्थानक', 'बस और रेलवे स्टेशन', 'Which platform does this train leave from? Two tickets to Pune.', 'पुण्यासाठी दोन तिकिटे, ही गाडी कोणत्या फलाटावर येईल?', 'पुणे के लिए दो टिकट, यह गाड़ी किस प्लेटफॉर्म पर आएगी?', 'Train', 30)
ON CONFLICT (id) DO UPDATE SET
  title_en = EXCLUDED.title_en,
  title_mr = EXCLUDED.title_mr,
  title_hi = EXCLUDED.title_hi;
INSERT INTO public.lessons (id, level, module_name, sequence_order, title_en, title_mr, title_hi, description_en, description_mr, description_hi, icon, xp_reward)
VALUES ('les_16', 'elementary', 'Module 4: Travel & Commute', 16, 'Landmarks, Near & Far', 'जवळ, लांब आणि महत्त्वाच्या जागा', 'पास, दूर और प्रमुख स्थान', 'Is it within walking distance? Near the post office.', 'चालत जाण्याइतके जवळ आहे का? पोस्ट ऑफिस जवळ आहे.', 'क्या यह पैदल दूरी पर है? डाकघर के पास है।', 'MapPin', 25)
ON CONFLICT (id) DO UPDATE SET
  title_en = EXCLUDED.title_en,
  title_mr = EXCLUDED.title_mr,
  title_hi = EXCLUDED.title_hi;
INSERT INTO public.lessons (id, level, module_name, sequence_order, title_en, title_mr, title_hi, description_en, description_mr, description_hi, icon, xp_reward)
VALUES ('les_17', 'intermediate', 'Module 5: Workplace & Practical Life', 17, 'Office & Shop Floor Greetings', 'ऑफिस आणि कामाच्या ठिकाणी संभाषण', 'दफ्तर और कार्यस्थल पर बातचीत', 'Good morning sir/madam, I have completed the work.', 'गुड मॉर्निंग सर, मी काम पूर्ण केले आहे सांगायला शिका.', 'गुड मॉर्निंग सर, मैंने काम पूरा कर लिया है।', 'Briefcase', 30)
ON CONFLICT (id) DO UPDATE SET
  title_en = EXCLUDED.title_en,
  title_mr = EXCLUDED.title_mr,
  title_hi = EXCLUDED.title_hi;
INSERT INTO public.lessons (id, level, module_name, sequence_order, title_en, title_mr, title_hi, description_en, description_mr, description_hi, icon, xp_reward)
VALUES ('les_18', 'intermediate', 'Module 5: Workplace & Practical Life', 18, 'Making & Answering Phone Calls', 'फोनवर बोलणे आणि उत्तर देणे', 'फोन पर बात करना और सुनना', 'Hello, may I speak to Rahul? Please hold on a moment.', 'हॅलो, राहुलशी बोलू शकेन का? कृपया एक मिनिट थांबा.', 'हैलो, क्या मैं राहुल से बात कर सकता हूँ? एक मिनट रुकिए।', 'PhoneCall', 30)
ON CONFLICT (id) DO UPDATE SET
  title_en = EXCLUDED.title_en,
  title_mr = EXCLUDED.title_mr,
  title_hi = EXCLUDED.title_hi;
INSERT INTO public.lessons (id, level, module_name, sequence_order, title_en, title_mr, title_hi, description_en, description_mr, description_hi, icon, xp_reward)
VALUES ('les_19', 'intermediate', 'Module 5: Workplace & Practical Life', 19, 'Simple Job Interview Answers', 'नोकरीच्या मुलाखतीत सोपी उत्तरे', 'नौकरी के इंटरव्यू में सरल उत्तर', 'Tell me about your experience and skills with confidence.', 'आपला अनुभव आणि कौशल्य आत्मविश्वासाने सांगा.', 'अपना अनुभव और हुनर पूरे आत्मविश्वास के साथ बताएं।', 'Award', 35)
ON CONFLICT (id) DO UPDATE SET
  title_en = EXCLUDED.title_en,
  title_mr = EXCLUDED.title_mr,
  title_hi = EXCLUDED.title_hi;
INSERT INTO public.lessons (id, level, module_name, sequence_order, title_en, title_mr, title_hi, description_en, description_mr, description_hi, icon, xp_reward)
VALUES ('les_20', 'intermediate', 'Module 5: Workplace & Practical Life', 20, 'Sending WhatsApp & Short Messages', 'व्हॉट्सॲप आणि छोटे मेसेज लिहिणे', 'व्हाट्सएप और छोटे मैसेज लिखना', 'Clear, respectful short text messages for work and family.', 'कामासाठी व कौटुंबिक संवादासाठी स्पष्ट छोटे संदेश लिहा.', 'काम और परिजनों के लिए स्पष्ट और विनम्र मैसेज लिखना।', 'MessageSquare', 30)
ON CONFLICT (id) DO UPDATE SET
  title_en = EXCLUDED.title_en,
  title_mr = EXCLUDED.title_mr,
  title_hi = EXCLUDED.title_hi;
INSERT INTO public.lessons (id, level, module_name, sequence_order, title_en, title_mr, title_hi, description_en, description_mr, description_hi, icon, xp_reward)
VALUES ('les_21', 'intermediate', 'Module 6: Health & Emergency', 21, 'Visiting a Doctor & Medical Store', 'डॉक्टरांकडे जाणे आणि औषधांचे दुकान', 'डॉक्टर के पास जाना और मेडिकल स्टोर', 'I have a headache, fever, stomach ache. How many times a day?', 'माझे डोके दुखत आहे, ताप आहे. गोळी दिवसातून किती वेळा?', 'मुझे सिरदर्द, बुखार या पेट दर्द है। दवा दिन में कितनी बार?', 'Stethoscope', 30)
ON CONFLICT (id) DO UPDATE SET
  title_en = EXCLUDED.title_en,
  title_mr = EXCLUDED.title_mr,
  title_hi = EXCLUDED.title_hi;
INSERT INTO public.lessons (id, level, module_name, sequence_order, title_en, title_mr, title_hi, description_en, description_mr, description_hi, icon, xp_reward)
VALUES ('les_22', 'intermediate', 'Module 6: Health & Emergency', 22, 'Emergency & Seeking Urgent Help', 'आपत्कालीन प्रसंग आणि तत्काळ मदत मागणे', 'आपातकालीन स्थिति और तुरंत मदद मांगना', 'Please help me! Call an ambulance. I lost my bag.', 'कृपया मदत करा! ॲम्ब्युलन्स बोलवा. माझी बॅग हरवली.', 'कृपया मदद कीजिए! एम्बुलेंस बुलाइए। मेरा बैग खो गया।', 'AlertCircle', 35)
ON CONFLICT (id) DO UPDATE SET
  title_en = EXCLUDED.title_en,
  title_mr = EXCLUDED.title_mr,
  title_hi = EXCLUDED.title_hi;

-- --- 2. VOCABULARY ---
INSERT INTO public.vocabulary (lesson_id, word, phonetic, part_of_speech, meaning_mr, meaning_hi, meaning_en, example_en, example_mr, example_hi, difficulty)
VALUES ('les_01', 'Hello', 'हे-लो (hɛˈloʊ)', 'interjection', 'नमस्कार / हॅलो', 'नमस्ते / हैलो', 'A friendly greeting', 'Hello, nice to meet you.', 'हॅलो, तुम्हाला भेटून आनंद झाला.', 'हैलो, आपसे मिलकर खुशी हुई।', 'easy');
INSERT INTO public.vocabulary (lesson_id, word, phonetic, part_of_speech, meaning_mr, meaning_hi, meaning_en, example_en, example_mr, example_hi, difficulty)
VALUES ('les_01', 'Good morning', 'गुड मॉर्न-इंग (ɡʊd ˈmɔːrnɪŋ)', 'phrase', 'शुभ सकाळ', 'शुभ प्रभात / गुड मॉर्निंग', 'Morning greeting until noon', 'Good morning, teacher!', 'शुभ सकाळ, सर!', 'शुभ प्रभात, सर!', 'easy');
INSERT INTO public.vocabulary (lesson_id, word, phonetic, part_of_speech, meaning_mr, meaning_hi, meaning_en, example_en, example_mr, example_hi, difficulty)
VALUES ('les_01', 'Good afternoon', 'गुड आफ-टर-नून (ɡʊd ˌæf.tɚˈnuːn)', 'phrase', 'शुभ दुपार', 'शुभ दोपहर', 'Greeting after 12 noon', 'Good afternoon, everyone.', 'शुभ दुपार, सर्वांना.', 'शुभ दोपहर, सभी को।', 'easy');
INSERT INTO public.vocabulary (lesson_id, word, phonetic, part_of_speech, meaning_mr, meaning_hi, meaning_en, example_en, example_mr, example_hi, difficulty)
VALUES ('les_01', 'Good evening', 'गुड ईव-निंग (ɡʊd ˈiːvnɪŋ)', 'phrase', 'शुभ संध्याकाळ', 'शुभ संध्या', 'Greeting in the evening', 'Good evening, Sir.', 'शुभ संध्याकाळ, सर.', 'शुभ संध्या, सर।', 'easy');
INSERT INTO public.vocabulary (lesson_id, word, phonetic, part_of_speech, meaning_mr, meaning_hi, meaning_en, example_en, example_mr, example_hi, difficulty)
VALUES ('les_01', 'Goodbye', 'गुड-बाय (ɡʊdˈbaɪ)', 'interjection', 'निरोप / पुन्हा भेटू', 'अलविदा / फिर मिलेंगे', 'Farewell expression', 'Goodbye, see you tomorrow!', 'गुडबाय, उद्या भेटू!', 'अलविदा, कल मिलते हैं!', 'easy');
INSERT INTO public.vocabulary (lesson_id, word, phonetic, part_of_speech, meaning_mr, meaning_hi, meaning_en, example_en, example_mr, example_hi, difficulty)
VALUES ('les_02', 'Name', 'नेम (neɪm)', 'noun', 'नाव', 'नाम', 'A word by which someone is known', 'My name is Sunita.', 'माझे नाव सुनिता आहे.', 'मेरा नाम सुनीता है।', 'easy');
INSERT INTO public.vocabulary (lesson_id, word, phonetic, part_of_speech, meaning_mr, meaning_hi, meaning_en, example_en, example_mr, example_hi, difficulty)
VALUES ('les_02', 'From', 'फ्रॉम (frɒm)', 'preposition', '...कडून / ...हून (मूळ ठिकाण)', '...से (मूल स्थान)', 'Indicating origin', 'I am from Pune.', 'मी पुण्याचा आहे.', 'मैं पुणे से हूँ।', 'easy');
INSERT INTO public.vocabulary (lesson_id, word, phonetic, part_of_speech, meaning_mr, meaning_hi, meaning_en, example_en, example_mr, example_hi, difficulty)
VALUES ('les_02', 'Live', 'लिव्ह (lɪv)', 'verb', 'राहणे', 'रहना', 'To make one''s home in a place', 'I live in Mumbai.', 'मी मुंबईत राहतो.', 'मैं मुंबई में रहता हूँ।', 'easy');
INSERT INTO public.vocabulary (lesson_id, word, phonetic, part_of_speech, meaning_mr, meaning_hi, meaning_en, example_en, example_mr, example_hi, difficulty)
VALUES ('les_02', 'Student', 'स्ट्यू-डंट (ˈstuːdənt)', 'noun', 'विद्यार्थी / विद्यार्थिनी', 'विद्यार्थी / छात्र', 'A person who is studying', 'She is a college student.', 'ती कॉलेजची विद्यार्थिनी आहे.', 'वह कॉलेज की छात्रा है।', 'easy');
INSERT INTO public.vocabulary (lesson_id, word, phonetic, part_of_speech, meaning_mr, meaning_hi, meaning_en, example_en, example_mr, example_hi, difficulty)
VALUES ('les_02', 'Teacher', 'टी-चर (ˈtiːtʃər)', 'noun', 'शिक्षक / शिक्षिका', 'शिक्षक / अध्यापिका', 'A person who teaches', 'My mother is a teacher.', 'माझी आई शिक्षिका आहे.', 'मेरी माँ एक अध्यापिका हैं।', 'easy');
INSERT INTO public.vocabulary (lesson_id, word, phonetic, part_of_speech, meaning_mr, meaning_hi, meaning_en, example_en, example_mr, example_hi, difficulty)
VALUES ('les_03', 'Fine', 'फाइन (faɪn)', 'adjective', 'मजेत / छान', 'बढ़िया / ठीक', 'In good health and spirits', 'I am fine, thank you.', 'मी मजेत आहे, धन्यवाद.', 'मैं ठीक हूँ, धन्यवाद।', 'easy');
INSERT INTO public.vocabulary (lesson_id, word, phonetic, part_of_speech, meaning_mr, meaning_hi, meaning_en, example_en, example_mr, example_hi, difficulty)
VALUES ('les_03', 'Happy', 'हॅ-पी (ˈhæpi)', 'adjective', 'आनंदी', 'खुश / प्रसन्न', 'Feeling pleasure or contentment', 'We are very happy today.', 'आम्ही आज खूप आनंदी आहोत.', 'हम आज बहुत खुश हैं।', 'easy');
INSERT INTO public.vocabulary (lesson_id, word, phonetic, part_of_speech, meaning_mr, meaning_hi, meaning_en, example_en, example_mr, example_hi, difficulty)
VALUES ('les_03', 'Tired', 'टायर्ड (ˈtaɪərd)', 'adjective', 'थकलेला / थकलेली', 'थका हुआ / थकी हुई', 'In need of sleep or rest', 'I am a little tired after work.', 'कामानंतर मी थोडा थकलो आहे.', 'काम के बाद मैं थोड़ा थक गया हूँ।', 'easy');
INSERT INTO public.vocabulary (lesson_id, word, phonetic, part_of_speech, meaning_mr, meaning_hi, meaning_en, example_en, example_mr, example_hi, difficulty)
VALUES ('les_03', 'Busy', 'बि-झी (ˈbɪzi)', 'adjective', 'व्यस्त / कामात असलेला', 'व्यस्त / काम में लगा', 'Actively engaged in an activity', 'Are you busy right now?', 'तुम्ही आता कामात आहात का?', 'क्या आप अभी व्यस्त हैं?', 'easy');
INSERT INTO public.vocabulary (lesson_id, word, phonetic, part_of_speech, meaning_mr, meaning_hi, meaning_en, example_en, example_mr, example_hi, difficulty)
VALUES ('les_04', 'Please', 'प्लीझ (pliːz)', 'adverb', 'कृपया', 'कृपया', 'Polite request word', 'Please give me a glass of water.', 'कृपया मला एक ग्लास पाणी द्या.', 'कृपया मुझे एक गिलास पानी दीजिए।', 'easy');
INSERT INTO public.vocabulary (lesson_id, word, phonetic, part_of_speech, meaning_mr, meaning_hi, meaning_en, example_en, example_mr, example_hi, difficulty)
VALUES ('les_04', 'Thank you', 'थँक यू (θæŋk juː)', 'phrase', 'धन्यवाद / आभारी आहे', 'धन्यवाद / शुक्रिया', 'Expression of gratitude', 'Thank you for your help.', 'तुमच्या मदतीबद्दल धन्यवाद.', 'आपकी मदद के लिए धन्यवाद।', 'easy');
INSERT INTO public.vocabulary (lesson_id, word, phonetic, part_of_speech, meaning_mr, meaning_hi, meaning_en, example_en, example_mr, example_hi, difficulty)
VALUES ('les_04', 'Sorry', 'सॉ-री (ˈsɒri)', 'adjective', 'माफ करा', 'माफ़ कीजिए', 'Expression of apology', 'I am sorry for being late.', 'उशीर झाल्याबद्दल माफ करा.', 'देर होने के लिए माफ़ कीजिए।', 'easy');
INSERT INTO public.vocabulary (lesson_id, word, phonetic, part_of_speech, meaning_mr, meaning_hi, meaning_en, example_en, example_mr, example_hi, difficulty)
VALUES ('les_04', 'Excuse me', 'एक्स-क्यूझ मी (ɪkˈskjuːz mi)', 'phrase', 'ऐका ना / जरा बाजूला व्हा', 'सुनिए / ज़रा ध्यान दीजिए', 'Polite attention-getter or pardon', 'Excuse me, where is the ticket counter?', 'ऐका ना, तिकीट खिडकी कुठे आहे?', 'सुनिए, टिकट खिड़की कहाँ है?', 'easy');
INSERT INTO public.vocabulary (lesson_id, word, phonetic, part_of_speech, meaning_mr, meaning_hi, meaning_en, example_en, example_mr, example_hi, difficulty)
VALUES ('les_04', 'Welcome', 'वेल-कम (ˈwɛlkəm)', 'phrase', 'स्वागत आहे / काही हरकत नाही', 'स्वागत है / कोई बात नहीं', 'Friendly greeting or response to thank you', 'You are always welcome.', 'तुमचे नेहमीच स्वागत आहे.', 'आपका हमेशा स्वागत है।', 'easy');
INSERT INTO public.vocabulary (lesson_id, word, phonetic, part_of_speech, meaning_mr, meaning_hi, meaning_en, example_en, example_mr, example_hi, difficulty)
VALUES ('les_05', 'Wake up', 'वेक अप (weɪk ʌp)', 'phrasal verb', 'झोपेतून उठणे', 'नींद से जागना', 'Emerge from sleep', 'I wake up at six in the morning.', 'मी सकाळी सहा वाजता उठतो.', 'मैं सुबह छह बजे उठता हूँ।', 'easy');
INSERT INTO public.vocabulary (lesson_id, word, phonetic, part_of_speech, meaning_mr, meaning_hi, meaning_en, example_en, example_mr, example_hi, difficulty)
VALUES ('les_05', 'Brush', 'ब्रश (brʌʃ)', 'verb', 'दात घासणे', 'दांत साफ करना', 'Clean teeth with a brush', 'Brush your teeth twice daily.', 'दिवसातून दोनदा दात घासा.', 'दिन में दो बार दाँत ब्रश करें।', 'easy');
INSERT INTO public.vocabulary (lesson_id, word, phonetic, part_of_speech, meaning_mr, meaning_hi, meaning_en, example_en, example_mr, example_hi, difficulty)
VALUES ('les_05', 'Bath', 'बाथ (bɑːθ)', 'noun', 'आंघोळ', 'स्नान / नहाना', 'Washing the whole body', 'I take a warm bath every morning.', 'मी दररोज सकाळी कोमट पाण्याने आंघोळ करतो.', 'मैं रोज़ सुबह गर्म पानी से नहाता हूँ।', 'easy');
INSERT INTO public.vocabulary (lesson_id, word, phonetic, part_of_speech, meaning_mr, meaning_hi, meaning_en, example_en, example_mr, example_hi, difficulty)
VALUES ('les_05', 'Breakfast', 'ब्रेक-फस्ट (ˈbrɛkfəst)', 'noun', 'सकाळचा नाश्ता', 'सुबह का नाश्ता', 'The first meal of the day', 'Poha is ready for breakfast.', 'नाश्त्यासाठी पोहे तयार आहेत.', 'नाश्ते के लिए पोहा तैयार है।', 'easy');
INSERT INTO public.vocabulary (lesson_id, word, phonetic, part_of_speech, meaning_mr, meaning_hi, meaning_en, example_en, example_mr, example_hi, difficulty)
VALUES ('les_05', 'Sleep', 'स्लीप (sliːp)', 'verb', 'झोपणे', 'सोना', 'Rest in sleep', 'I sleep at ten PM.', 'मी रात्री दहा वाजता झोपतो.', 'मैं रात को दस बजे सोता हूँ।', 'easy');
INSERT INTO public.vocabulary (lesson_id, word, phonetic, part_of_speech, meaning_mr, meaning_hi, meaning_en, example_en, example_mr, example_hi, difficulty)
VALUES ('les_06', 'Water', 'वॉ-टर (ˈwɔːtər)', 'noun', 'पाणी', 'पानी / जल', 'Clear liquid essential for life', 'Drink plenty of clean water.', 'भरपूर स्वच्छ पाणी प्या.', 'खूब सारा साफ़ पानी पिएं।', 'easy');
INSERT INTO public.vocabulary (lesson_id, word, phonetic, part_of_speech, meaning_mr, meaning_hi, meaning_en, example_en, example_mr, example_hi, difficulty)
VALUES ('les_06', 'Tea', 'टी (tiː)', 'noun', 'चहा', 'चाय', 'Hot beverage', 'Would you like some hot tea?', 'तुम्हाला गरमागरम चहा हवा आहे का?', 'क्या आपको गरम चाय चाहिए?', 'easy');
INSERT INTO public.vocabulary (lesson_id, word, phonetic, part_of_speech, meaning_mr, meaning_hi, meaning_en, example_en, example_mr, example_hi, difficulty)
VALUES ('les_06', 'Sugar', 'शु-गर (ˈʃʊɡər)', 'noun', 'साखर', 'चीनी / शक्कर', 'Sweet crystalline substance', 'Less sugar for me, please.', 'कृपया माझ्यासाठी कमी साखर घाला.', 'कृपया मेरे लिए कम चीनी डालिए।', 'easy');
INSERT INTO public.vocabulary (lesson_id, word, phonetic, part_of_speech, meaning_mr, meaning_hi, meaning_en, example_en, example_mr, example_hi, difficulty)
VALUES ('les_06', 'Salt', 'सॉल्ट (sɔːlt)', 'noun', 'मीठ', 'नमक', 'White seasoning mineral', 'Pass the salt, please.', 'कृपया मीठ इकडे द्या.', 'कृपया नमक आगे बढ़ाइए।', 'easy');
INSERT INTO public.vocabulary (lesson_id, word, phonetic, part_of_speech, meaning_mr, meaning_hi, meaning_en, example_en, example_mr, example_hi, difficulty)
VALUES ('les_06', 'Spicy', 'स्पाय-सी (ˈspaɪsi)', 'adjective', 'तिखट / मसालेदार', 'तीखा / मसालेदार', 'Pungent or hot with chili', 'This curry is very spicy.', 'ही भाजी खूप तिखट आहे.', 'यह सब्जी बहुत तीखी है।', 'easy');
INSERT INTO public.vocabulary (lesson_id, word, phonetic, part_of_speech, meaning_mr, meaning_hi, meaning_en, example_en, example_mr, example_hi, difficulty)
VALUES ('les_06', 'Sweet', 'स्वीट (swiːt)', 'adjective', 'गोड', 'मीठा', 'Having pleasant sugary taste', 'The mangoes are very sweet.', 'आंबे खूप गोड आहेत.', 'आम बहुत मीठे हैं।', 'easy');
INSERT INTO public.vocabulary (lesson_id, word, phonetic, part_of_speech, meaning_mr, meaning_hi, meaning_en, example_en, example_mr, example_hi, difficulty)
VALUES ('les_07', 'Today', 'टु-डे (təˈdeɪ)', 'noun', 'आज', 'आज', 'On this present day', 'Today is a sunny day.', 'आज छान ऊन पडले आहे.', 'आज खिली हुई धूप है।', 'easy');
INSERT INTO public.vocabulary (lesson_id, word, phonetic, part_of_speech, meaning_mr, meaning_hi, meaning_en, example_en, example_mr, example_hi, difficulty)
VALUES ('les_07', 'Tomorrow', 'टु-मॉ-रो (təˈmɒroʊ)', 'noun', 'उद्या', 'कल (आने वाला)', 'The day following today', 'I will call you tomorrow.', 'मी तुम्हाला उद्या फोन करेन.', 'मैं आपको कल फोन करूँगा।', 'easy');
INSERT INTO public.vocabulary (lesson_id, word, phonetic, part_of_speech, meaning_mr, meaning_hi, meaning_en, example_en, example_mr, example_hi, difficulty)
VALUES ('les_07', 'Yesterday', 'यस-टर-डे (ˈjɛstərdeɪ)', 'noun', 'काल', 'कल (बीता हुआ)', 'On the day before today', 'It rained heavily yesterday.', 'काल खूप जोराचा पाऊस पडला.', 'कल बहुत तेज़ बारिश हुई।', 'easy');
INSERT INTO public.vocabulary (lesson_id, word, phonetic, part_of_speech, meaning_mr, meaning_hi, meaning_en, example_en, example_mr, example_hi, difficulty)
VALUES ('les_07', 'Time', 'टाइम (taɪm)', 'noun', 'वेळ / प्रहर', 'समय / वक्त', 'Continuous progression of events', 'What is the time now?', 'आता किती वेळ झाली आहे?', 'अभी क्या समय हुआ है?', 'easy');
INSERT INTO public.vocabulary (lesson_id, word, phonetic, part_of_speech, meaning_mr, meaning_hi, meaning_en, example_en, example_mr, example_hi, difficulty)
VALUES ('les_07', 'Minute', 'मि-निट (ˈmɪnɪt)', 'noun', 'मिनिट', 'मिनट', 'Sixty seconds', 'Wait for five minutes, please.', 'कृपया पाच मिनिटे थांबा.', 'कृपया पाँच मिनट इंतज़ार कीजिए।', 'easy');
INSERT INTO public.vocabulary (lesson_id, word, phonetic, part_of_speech, meaning_mr, meaning_hi, meaning_en, example_en, example_mr, example_hi, difficulty)
VALUES ('les_08', 'Mother', 'म-दर (ˈmʌðər)', 'noun', 'आई', 'माँ / माता जी', 'Female parent', 'My mother cooks delicious food.', 'माझी आई खूप चविष्ट जेवण बनवते.', 'मेरी माँ बहुत स्वादिष्ट खाना बनाती हैं।', 'easy');
INSERT INTO public.vocabulary (lesson_id, word, phonetic, part_of_speech, meaning_mr, meaning_hi, meaning_en, example_en, example_mr, example_hi, difficulty)
VALUES ('les_08', 'Father', 'फा-दर (ˈfɑːðər)', 'noun', 'बाबा / वडील', 'पिता जी / पापा', 'Male parent', 'My father is a kind man.', 'माझे वडील प्रेमळ स्वभावाचे आहेत.', 'मेरे पिता जी बहुत दयालु हैं।', 'easy');
INSERT INTO public.vocabulary (lesson_id, word, phonetic, part_of_speech, meaning_mr, meaning_hi, meaning_en, example_en, example_mr, example_hi, difficulty)
VALUES ('les_08', 'Brother', 'ब्र-दर (ˈbrʌðər)', 'noun', 'भाऊ', 'भाई', 'Male sibling', 'I have one elder brother.', 'मला एक मोठा भाऊ आहे.', 'मेरा एक बड़ा भाई है।', 'easy');
INSERT INTO public.vocabulary (lesson_id, word, phonetic, part_of_speech, meaning_mr, meaning_hi, meaning_en, example_en, example_mr, example_hi, difficulty)
VALUES ('les_08', 'Sister', 'सिस-टर (ˈsɪstər)', 'noun', 'बहीण', 'बहन', 'Female sibling', 'My sister goes to school.', 'माझी बहीण शाळेत जाते.', 'मेरी बहन स्कूल जाती है।', 'easy');
INSERT INTO public.vocabulary (lesson_id, word, phonetic, part_of_speech, meaning_mr, meaning_hi, meaning_en, example_en, example_mr, example_hi, difficulty)
VALUES ('les_08', 'Children', 'चिल-ड्रन (ˈtʃɪldrən)', 'noun', 'मुले / बाळे', 'बच्चे', 'Young boys and girls', 'The children are playing in the garden.', 'मुले बागेत खेळत आहेत.', 'बच्चे बगीचे में खेल रहे हैं।', 'easy');
INSERT INTO public.vocabulary (lesson_id, word, phonetic, part_of_speech, meaning_mr, meaning_hi, meaning_en, example_en, example_mr, example_hi, difficulty)
VALUES ('les_09', 'Vegetables', 'व्हेज-ट-बल्स (ˈvɛdʒtəbəlz)', 'noun', 'भाज्या / तरकारी', 'सब्जियाँ', 'Plants used as food', 'Fresh vegetables are good for health.', 'ताज्या भाज्या आरोग्यासाठी चांगल्या असतात.', 'ताज़ी सब्जियाँ स्वास्थ्य के लिए अच्छी होती हैं।', 'medium');
INSERT INTO public.vocabulary (lesson_id, word, phonetic, part_of_speech, meaning_mr, meaning_hi, meaning_en, example_en, example_mr, example_hi, difficulty)
VALUES ('les_09', 'Potato', 'प-टे-टो (pəˈteɪtoʊ)', 'noun', 'बटाटा', 'आलू', 'Starchy root vegetable', 'Give me two kilos of potatoes.', 'मला दोन किलो बटाटे द्या.', 'मुझे दो किलो आलू दीजिए।', 'easy');
INSERT INTO public.vocabulary (lesson_id, word, phonetic, part_of_speech, meaning_mr, meaning_hi, meaning_en, example_en, example_mr, example_hi, difficulty)
VALUES ('les_09', 'Onion', 'अन-यन (ˈʌnjən)', 'noun', 'कांदा', 'प्याज', 'Pungent bulb vegetable', 'What is the price of onions today?', 'आज कांद्याचा काय भाव आहे?', 'आज प्याज का क्या दाम है?', 'easy');
INSERT INTO public.vocabulary (lesson_id, word, phonetic, part_of_speech, meaning_mr, meaning_hi, meaning_en, example_en, example_mr, example_hi, difficulty)
VALUES ('les_09', 'Tomato', 'ट-मा-टो (təˈmɑːtoʊ)', 'noun', 'टोमॅटो', 'टमाटर', 'Red juicy fruit used as vegetable', 'These red tomatoes look fresh.', 'हे लाल टोमॅटो ताजे दिसत आहेत.', 'ये लाल टमाटर ताज़े दिख रहे हैं।', 'easy');
INSERT INTO public.vocabulary (lesson_id, word, phonetic, part_of_speech, meaning_mr, meaning_hi, meaning_en, example_en, example_mr, example_hi, difficulty)
VALUES ('les_09', 'Fresh', 'फ्रेश (frɛʃ)', 'adjective', 'ताजे / टवटवीत', 'ताज़ा', 'Recently made or harvested', 'Are these coriander leaves fresh?', 'ही कोथिंबीर ताजी आहे का?', 'क्या यह धनिया ताज़ा है?', 'easy');
INSERT INTO public.vocabulary (lesson_id, word, phonetic, part_of_speech, meaning_mr, meaning_hi, meaning_en, example_en, example_mr, example_hi, difficulty)
VALUES ('les_10', 'Price', 'प्राइस (praɪs)', 'noun', 'किंमत / दर', 'दाम / कीमत', 'Amount of money needed to buy something', 'The price is fifty rupees.', 'किंमत पन्नास रुपये आहे.', 'दाम पचास रुपये है।', 'easy');
INSERT INTO public.vocabulary (lesson_id, word, phonetic, part_of_speech, meaning_mr, meaning_hi, meaning_en, example_en, example_mr, example_hi, difficulty)
VALUES ('les_10', 'Cost', 'कॉस्ट (kɒst)', 'noun/verb', 'खर्च / किंमत पडणे', 'लागत / कीमत होना', 'Value or charge of an item', 'How much does this shirt cost?', 'या शर्टची किंमत किती आहे?', 'इस कमीज़ की क्या कीमत है?', 'easy');
INSERT INTO public.vocabulary (lesson_id, word, phonetic, part_of_speech, meaning_mr, meaning_hi, meaning_en, example_en, example_mr, example_hi, difficulty)
VALUES ('les_10', 'Discount', 'डिस-काउंट (ˈdɪskaʊnt)', 'noun', 'सूट / कमी करणे', 'छूट / रियायत', 'Deduction from usual price', 'Can you give me a small discount?', 'तुम्ही मला थोडी सूट देऊ शकता का?', 'क्या आप मुझे थोड़ी छूट दे सकते हैं?', 'medium');
INSERT INTO public.vocabulary (lesson_id, word, phonetic, part_of_speech, meaning_mr, meaning_hi, meaning_en, example_en, example_mr, example_hi, difficulty)
VALUES ('les_10', 'Expensive', 'एक्स-पेन-सिव्ह (ɪkˈspɛnsɪv)', 'adjective', 'महाग', 'महँगा', 'Costing a lot of money', 'That watch is too expensive for me.', 'ते घड्याळ माझ्यासाठी खूप महाग आहे.', 'वह घड़ी मेरे लिए बहुत महँगी है।', 'medium');
INSERT INTO public.vocabulary (lesson_id, word, phonetic, part_of_speech, meaning_mr, meaning_hi, meaning_en, example_en, example_mr, example_hi, difficulty)
VALUES ('les_10', 'Cheap', 'चीप (tʃiːp)', 'adjective', 'स्वस्त / रास्त दराचे', 'सस्ता / कम दाम का', 'Low in price', 'The street market has cheap clothes.', 'रस्त्यावरील बाजारात स्वस्त कपडे मिळतात.', 'सड़क के बाज़ार में सस्ते कपड़े मिलते हैं।', 'easy');
INSERT INTO public.vocabulary (lesson_id, word, phonetic, part_of_speech, meaning_mr, meaning_hi, meaning_en, example_en, example_mr, example_hi, difficulty)
VALUES ('les_11', 'Shirt', 'शर्ट (ʃɜːrt)', 'noun', 'शर्ट / सदरा', 'कमीज़ / शर्ट', 'Garment worn on upper body', 'I want a cotton blue shirt.', 'मला सुती निळा शर्ट हवा आहे.', 'मुझे सूती नीली कमीज़ चाहिए।', 'easy');
INSERT INTO public.vocabulary (lesson_id, word, phonetic, part_of_speech, meaning_mr, meaning_hi, meaning_en, example_en, example_mr, example_hi, difficulty)
VALUES ('les_11', 'Size', 'साइज (saɪz)', 'noun', 'माप / आकार', 'साइज / नाप', 'Relative dimensions of something', 'What size do you wear?', 'तुम्हाला कोणते माप लागते?', 'आप कौन सा साइज पहनते हैं?', 'easy');
INSERT INTO public.vocabulary (lesson_id, word, phonetic, part_of_speech, meaning_mr, meaning_hi, meaning_en, example_en, example_mr, example_hi, difficulty)
VALUES ('les_11', 'Colour', 'क-लर (ˈkʌlər)', 'noun', 'रंग', 'रंग', 'Visual appearance such as red, blue, green', 'Do you have this in white colour?', 'हे पांढऱ्या रंगात आहे का?', 'क्या यह सफेद रंग में है?', 'easy');
INSERT INTO public.vocabulary (lesson_id, word, phonetic, part_of_speech, meaning_mr, meaning_hi, meaning_en, example_en, example_mr, example_hi, difficulty)
VALUES ('les_11', 'Trial room', 'ट्रायल रूम (ˈtraɪəl ruːm)', 'noun', 'कपडे घालून पाहण्याची खोली', 'कपड़े पहनकर देखने का कमरा', 'Fitting room in a clothes shop', 'Where is the trial room?', 'ट्रायल रूम कुठे आहे?', 'ट्रायल रूम कहाँ है?', 'medium');
INSERT INTO public.vocabulary (lesson_id, word, phonetic, part_of_speech, meaning_mr, meaning_hi, meaning_en, example_en, example_mr, example_hi, difficulty)
VALUES ('les_12', 'Cash', 'कॅश (kæʃ)', 'noun', 'रोख पैसे', 'नकद / रोकड़ा', 'Money in coins or notes', 'I will pay by cash.', 'मी रोख पैसे देईन.', 'मैं नकद भुगतान करूँगा।', 'easy');
INSERT INTO public.vocabulary (lesson_id, word, phonetic, part_of_speech, meaning_mr, meaning_hi, meaning_en, example_en, example_mr, example_hi, difficulty)
VALUES ('les_12', 'Scan', 'स्कॅन (skæn)', 'verb', 'स्कॅन करणे (कॅमेराने QR कोड वाचणे)', 'स्कैन करना', 'Read digitally with camera', 'Please show me the QR code to scan.', 'स्कॅन करण्यासाठी कृपया QR कोड दाखवा.', 'स्कैन करने के लिए कृपया QR कोड दिखाइए।', 'easy');
INSERT INTO public.vocabulary (lesson_id, word, phonetic, part_of_speech, meaning_mr, meaning_hi, meaning_en, example_en, example_mr, example_hi, difficulty)
VALUES ('les_12', 'Change', 'चेंज (tʃeɪndʒ)', 'noun', 'सुट्टे पैसे / उरलेले पैसे', 'छुट्टे पैसे / बाकी बचे पैसे', 'Coins or smaller notes returned', 'Do you have change for five hundred rupees?', 'तुमच्याकडे पाचशे रुपयांचे सुट्टे आहेत का?', 'क्या आपके पास पाँच सौ के छुट्टे हैं?', 'easy');
INSERT INTO public.vocabulary (lesson_id, word, phonetic, part_of_speech, meaning_mr, meaning_hi, meaning_en, example_en, example_mr, example_hi, difficulty)
VALUES ('les_12', 'Bill', 'बिल (bɪl)', 'noun', 'पावती / बिल', 'बिल / रसीद', 'Statement of money owed for goods', 'Can I have the bill, please?', 'कृपया मला बिल मिळेल का?', 'कृपया मुझे बिल मिलेगा?', 'easy');
INSERT INTO public.vocabulary (lesson_id, word, phonetic, part_of_speech, meaning_mr, meaning_hi, meaning_en, example_en, example_mr, example_hi, difficulty)
VALUES ('les_13', 'Ride', 'राइड (raɪd)', 'noun/verb', 'प्रवास / फेरी', 'सवारी / सफर', 'A journey made in a vehicle', 'Thank you for the safe ride.', 'सुरक्षित प्रवासाबद्दल धन्यवाद.', 'सुरक्षित सफर के लिए शुक्रिया।', 'easy');
INSERT INTO public.vocabulary (lesson_id, word, phonetic, part_of_speech, meaning_mr, meaning_hi, meaning_en, example_en, example_mr, example_hi, difficulty)
VALUES ('les_13', 'Meter', 'मी-टर (ˈmiːtər)', 'noun', 'मीटर (भाडे मोजण्याचे यंत्र)', 'मीटर', 'Device measuring fare', 'Please put on the meter.', 'कृपया मीटर चालू करा.', 'कृपया मीटर चालू कीजिए।', 'easy');
INSERT INTO public.vocabulary (lesson_id, word, phonetic, part_of_speech, meaning_mr, meaning_hi, meaning_en, example_en, example_mr, example_hi, difficulty)
VALUES ('les_13', 'Stop', 'स्टॉप (stɒp)', 'verb', 'थांबणे / थांबवणे', 'रोकना / रुकना', 'Cease moving', 'Please stop the auto right here.', 'कृपया रिक्षा इथेच थांबवा.', 'कृपया ऑटो यहीं रोक दीजिए।', 'easy');
INSERT INTO public.vocabulary (lesson_id, word, phonetic, part_of_speech, meaning_mr, meaning_hi, meaning_en, example_en, example_mr, example_hi, difficulty)
VALUES ('les_13', 'Drop', 'ड्रॉप (drɒp)', 'verb', 'सोडणे (गाडीतून)', 'उतारना / छोड़ना', 'Let passenger get off', 'Can you drop me at the main gate?', 'तुम्ही मला मुख्य गेटवर सोडू शकता का?', 'क्या आप मुझे मेन गेट पर छोड़ सकते हैं?', 'easy');
INSERT INTO public.vocabulary (lesson_id, word, phonetic, part_of_speech, meaning_mr, meaning_hi, meaning_en, example_en, example_mr, example_hi, difficulty)
VALUES ('les_14', 'Straight', 'स्ट्रेट (streɪt)', 'adverb', 'सरळ', 'सीधा', 'Without bends or curves', 'Go straight for two hundred meters.', 'दोनशे मीटर सरळ पुढे जा.', 'दो सौ मीटर सीधा आगे जाइए।', 'easy');
INSERT INTO public.vocabulary (lesson_id, word, phonetic, part_of_speech, meaning_mr, meaning_hi, meaning_en, example_en, example_mr, example_hi, difficulty)
VALUES ('les_14', 'Left', 'लेफ्ट (lɛft)', 'noun/adjective', 'डावीकडे', 'बाएं', 'Toward the west side of body', 'Turn left after the temple.', 'मंदिराच्या पुढे डावीकडे वळा.', 'मंदिर के बाद बाएं मुड़िए।', 'easy');
INSERT INTO public.vocabulary (lesson_id, word, phonetic, part_of_speech, meaning_mr, meaning_hi, meaning_en, example_en, example_mr, example_hi, difficulty)
VALUES ('les_14', 'Right', 'राइट (raɪt)', 'noun/adjective', 'उजवीकडे', 'दाएं', 'Opposite of left', 'The bank is on your right hand side.', 'बँक तुमच्या उजव्या हाताला आहे.', 'बैंक आपके दाहिने हाथ पर है।', 'easy');
INSERT INTO public.vocabulary (lesson_id, word, phonetic, part_of_speech, meaning_mr, meaning_hi, meaning_en, example_en, example_mr, example_hi, difficulty)
VALUES ('les_14', 'Near', 'निअर (nɪər)', 'preposition', 'जवळ', 'पास / नज़दीक', 'At a short distance', 'Is there a chemist shop near here?', 'इथे जवळ औषधांचे दुकान आहे का?', 'क्या यहाँ पास में कोई मेडिकल स्टोर है?', 'easy');
INSERT INTO public.vocabulary (lesson_id, word, phonetic, part_of_speech, meaning_mr, meaning_hi, meaning_en, example_en, example_mr, example_hi, difficulty)
VALUES ('les_14', 'Far', 'फार (fɑːr)', 'adverb', 'लांब / दूर', 'दूर', 'At a great distance', 'The airport is quite far from here.', 'विमानतळ इथून बरेच लांब आहे.', 'हवाई अड्डा यहाँ से काफ़ी दूर है।', 'easy');
INSERT INTO public.vocabulary (lesson_id, word, phonetic, part_of_speech, meaning_mr, meaning_hi, meaning_en, example_en, example_mr, example_hi, difficulty)
VALUES ('les_15', 'Platform', 'प्लॅट-फॉर्म (ˈplætfɔːrm)', 'noun', 'फलाट / प्लॅटफॉर्म', 'प्लेटफॉर्म', 'Raised area at railway station', 'The express train is arriving on platform three.', 'एक्सप्रेस गाडी फलाट क्रमांक तीनवर येत आहे.', 'एक्सप्रेस ट्रेन प्लेटफॉर्म नंबर तीन पर आ रही है।', 'easy');
INSERT INTO public.vocabulary (lesson_id, word, phonetic, part_of_speech, meaning_mr, meaning_hi, meaning_en, example_en, example_mr, example_hi, difficulty)
VALUES ('les_15', 'Ticket', 'टि-किट (ˈtɪkɪt)', 'noun', 'तिकीट', 'टिकट', 'Certificate allowing travel', 'I need two second-class tickets.', 'मला दोन द्वितीय श्रेणीची तिकिटे हवी आहेत.', 'मुझे दो सेकंड क्लास की टिकटें चाहिए।', 'easy');
INSERT INTO public.vocabulary (lesson_id, word, phonetic, part_of_speech, meaning_mr, meaning_hi, meaning_en, example_en, example_mr, example_hi, difficulty)
VALUES ('les_15', 'Arrival', 'अ-राय-व्हल (əˈraɪvəl)', 'noun', 'आगमन / पोहोचणे', 'आगमन / पहुँचना', 'Act of reaching destination', 'What is the expected arrival time?', 'गाडी पोहोचण्याची अंदाजे वेळ काय आहे?', 'पहुँचने का अनुमानित समय क्या है?', 'medium');
INSERT INTO public.vocabulary (lesson_id, word, phonetic, part_of_speech, meaning_mr, meaning_hi, meaning_en, example_en, example_mr, example_hi, difficulty)
VALUES ('les_17', 'Office', 'ऑ-फिस (ˈɒfɪs)', 'noun', 'कार्यालय / कचेरी', 'दफ्तर / कार्यालय', 'Place of commercial or professional work', 'I reach the office at nine sharp.', 'मी बरोबर नऊ वाजता कार्यालयात पोहोचतो.', 'मैं ठीक नौ बजे दफ्तर पहुँचता हूँ।', 'easy');
INSERT INTO public.vocabulary (lesson_id, word, phonetic, part_of_speech, meaning_mr, meaning_hi, meaning_en, example_en, example_mr, example_hi, difficulty)
VALUES ('les_17', 'Meeting', 'मी-टिंग (ˈmiːtɪŋ)', 'noun', 'बैठक / सभा', 'बैठक / मीटिंग', 'Assembly of people for discussion', 'We have an important team meeting today.', 'आज आमची महत्त्वाची टीम बैठक आहे.', 'आज हमारी एक ज़रूरी टीम मीटिंग है।', 'easy');
INSERT INTO public.vocabulary (lesson_id, word, phonetic, part_of_speech, meaning_mr, meaning_hi, meaning_en, example_en, example_mr, example_hi, difficulty)
VALUES ('les_17', 'Manager', 'मॅ-ने-जर (ˈmænɪdʒər)', 'noun', 'व्यवस्थापक / मॅनेजर', 'प्रबंधक / मैनेजर', 'Person responsible for controlling a group', 'The manager approved my leave.', 'मॅनेजरने माझी रजा मंजूर केली.', 'मैनेजर ने मेरी छुट्टी मंजूर कर दी।', 'easy');
INSERT INTO public.vocabulary (lesson_id, word, phonetic, part_of_speech, meaning_mr, meaning_hi, meaning_en, example_en, example_mr, example_hi, difficulty)
VALUES ('les_17', 'Task', 'टास्क (tæsk)', 'noun', 'काम / नेमलेली जबाबदारी', 'काम / कार्य', 'Piece of work to be done', 'I finished all my daily tasks.', 'मी माझे रोजचे सर्व काम संपवले.', 'मैंने अपने सभी दैनिक कार्य पूरे कर लिए।', 'easy');
INSERT INTO public.vocabulary (lesson_id, word, phonetic, part_of_speech, meaning_mr, meaning_hi, meaning_en, example_en, example_mr, example_hi, difficulty)
VALUES ('les_18', 'Call', 'कॉल (kɔːl)', 'noun/verb', 'फोन करणे', 'फोन करना', 'Contact someone by phone', 'I will call you back in ten minutes.', 'मी दहा मिनिटांत तुम्हाला परत फोन करतो.', 'मैं दस मिनट में आपको वापस फोन करता हूँ।', 'easy');
INSERT INTO public.vocabulary (lesson_id, word, phonetic, part_of_speech, meaning_mr, meaning_hi, meaning_en, example_en, example_mr, example_hi, difficulty)
VALUES ('les_18', 'Hold', 'होल्ड (hoʊld)', 'verb', 'थांबणे (फोनवर)', 'रुकना (फोन पर)', 'Wait on phone line', 'Please hold the line for a moment.', 'कृपया फोनवर एक क्षण थांबा.', 'कृपया एक क्षण फोन पर रुकिए।', 'easy');
INSERT INTO public.vocabulary (lesson_id, word, phonetic, part_of_speech, meaning_mr, meaning_hi, meaning_en, example_en, example_mr, example_hi, difficulty)
VALUES ('les_18', 'Message', 'मे-सेज (ˈmɛsɪdʒ)', 'noun', 'संदेश / निरोप', 'संदेश / पैगाम', 'Verbal or written communication', 'Did you receive my text message?', 'तुम्हाला माझा मेसेज मिळाला का?', 'क्या आपको मेरा संदेश मिला?', 'easy');
INSERT INTO public.vocabulary (lesson_id, word, phonetic, part_of_speech, meaning_mr, meaning_hi, meaning_en, example_en, example_mr, example_hi, difficulty)
VALUES ('les_21', 'Doctor', 'डॉक्-टर (ˈdɒktər)', 'noun', 'डॉक्टर / वैद्य', 'डॉक्टर / चिकित्सक', 'Qualified medical practitioner', 'The doctor checked my pulse.', 'डॉक्टरांनी माझी नाडी तपासली.', 'डॉक्टर ने मेरी नब्ज़ जाँची।', 'easy');
INSERT INTO public.vocabulary (lesson_id, word, phonetic, part_of_speech, meaning_mr, meaning_hi, meaning_en, example_en, example_mr, example_hi, difficulty)
VALUES ('les_21', 'Medicine', 'मे-डि-सिन (ˈmɛdɪsɪn)', 'noun', 'औषध', 'दवा / दवाई', 'Drug used to treat disease', 'Take this medicine after food.', 'हे औषध जेवणानंतर घ्या.', 'यह दवा खाने के बाद लीजिए।', 'easy');
INSERT INTO public.vocabulary (lesson_id, word, phonetic, part_of_speech, meaning_mr, meaning_hi, meaning_en, example_en, example_mr, example_hi, difficulty)
VALUES ('les_21', 'Fever', 'फी-व्हर (ˈfiːvər)', 'noun', 'ताप', 'बुखार', 'Abnormally high body temperature', 'He has a mild fever since yesterday.', 'त्याला कालपासून थोडा ताप आहे.', 'उसे कल से हल्का बुखार है।', 'easy');
INSERT INTO public.vocabulary (lesson_id, word, phonetic, part_of_speech, meaning_mr, meaning_hi, meaning_en, example_en, example_mr, example_hi, difficulty)
VALUES ('les_21', 'Headache', 'हेड-एक (ˈhɛdeɪk)', 'noun', 'डोकेदुखी', 'सिरदर्द', 'Continuous pain in head', 'I have a severe headache today.', 'आज माझे डोके खूप दुखत आहे.', 'आज मुझे बहुत तेज़ सिरदर्द है।', 'medium');
INSERT INTO public.vocabulary (lesson_id, word, phonetic, part_of_speech, meaning_mr, meaning_hi, meaning_en, example_en, example_mr, example_hi, difficulty)
VALUES ('les_21', 'Stomach', 'स्ट-मक (ˈstʌmək)', 'noun', 'पोट', 'पेट', 'Digestive organ', 'My stomach hurts after eating.', 'जेवणानंतर माझे पोट दुखत आहे.', 'खाने के बाद मेरे पेट में दर्द हो रहा है।', 'medium');
INSERT INTO public.vocabulary (lesson_id, word, phonetic, part_of_speech, meaning_mr, meaning_hi, meaning_en, example_en, example_mr, example_hi, difficulty)
VALUES ('les_22', 'Help', 'हेल्प (hɛlp)', 'verb/noun', 'मदत', 'मदद / सहायता', 'Assistance given to someone', 'Please help me carry this bag.', 'कृपया ही बॅग उचलायला मदत करा.', 'कृपया यह बैग उठाने में मेरी मदद कीजिए।', 'easy');
INSERT INTO public.vocabulary (lesson_id, word, phonetic, part_of_speech, meaning_mr, meaning_hi, meaning_en, example_en, example_mr, example_hi, difficulty)
VALUES ('les_22', 'Police', 'पो-लीस (pəˈliːs)', 'noun', 'पोलीस', 'पुलिस', 'Civil force of a state', 'Dial one zero zero for the police.', 'पोलिसांसाठी १०० नंबर फिरवा.', 'पुलिस के लिए १०० नंबर डायल करें।', 'easy');
INSERT INTO public.vocabulary (lesson_id, word, phonetic, part_of_speech, meaning_mr, meaning_hi, meaning_en, example_en, example_mr, example_hi, difficulty)
VALUES ('les_22', 'Ambulance', 'ॲम-ब्यु-लन्स (ˈæmbjələns)', 'noun', 'रुग्णवाहिका / ॲम्ब्युलन्स', 'एम्बुलेंस / रोगी वाहन', 'Emergency hospital vehicle', 'Call an ambulance immediately!', 'लगेच ॲम्ब्युलन्स बोलवा!', 'तुरंत एम्बुलेंस बुलाइए!', 'medium');
INSERT INTO public.vocabulary (lesson_id, word, phonetic, part_of_speech, meaning_mr, meaning_hi, meaning_en, example_en, example_mr, example_hi, difficulty)
VALUES ('les_22', 'Lost', 'लॉस्ट (lɒst)', 'adjective/verb', 'हरवलेला / हरवणे', 'खोया हुआ / खो जाना', 'Unable to find one''s way or missing', 'I am lost, can you guide me?', 'मी रस्ता चुकलो आहे, मला मार्ग दाखवाल का?', 'मैं रास्ता भटक गया हूँ, क्या आप रास्ता बता सकते हैं?', 'easy');
INSERT INTO public.vocabulary (lesson_id, word, phonetic, part_of_speech, meaning_mr, meaning_hi, meaning_en, example_en, example_mr, example_hi, difficulty)
VALUES ('les_22', 'Safe', 'सेफ (seɪf)', 'adjective', 'सुरक्षित', 'सुरक्षित', 'Protected from danger', 'You are completely safe here.', 'तुम्ही इथे पूर्णपणे सुरक्षित आहात.', 'आप यहाँ पूरी तरह सुरक्षित हैं।', 'easy');
INSERT INTO public.vocabulary (lesson_id, word, phonetic, part_of_speech, meaning_mr, meaning_hi, meaning_en, example_en, example_mr, example_hi, difficulty)
VALUES ('les_03', 'Good', 'गुड (ɡʊd)', 'adjective', 'चांगला / छान', 'अच्छा / बढ़िया', 'Of high quality or pleasant', 'Have a good day!', 'तुमचा दिवस चांगला जावो!', 'आपका दिन शुभ हो!', 'easy');
INSERT INTO public.vocabulary (lesson_id, word, phonetic, part_of_speech, meaning_mr, meaning_hi, meaning_en, example_en, example_mr, example_hi, difficulty)
VALUES ('les_06', 'Milk', 'मिल्क (mɪlk)', 'noun', 'दूध', 'दूध', 'White nutrient-rich liquid', 'I drink warm milk before sleeping.', 'मी झोपण्यापूर्वी कोमट दूध पितो.', 'मैं सोने से पहले गर्म दूध पीता हूँ।', 'easy');
INSERT INTO public.vocabulary (lesson_id, word, phonetic, part_of_speech, meaning_mr, meaning_hi, meaning_en, example_en, example_mr, example_hi, difficulty)
VALUES ('les_06', 'Bread', 'ब्रेड (brɛd)', 'noun', 'पाव / ब्रेड', 'रोटी / ब्रेड', 'Baked staple food', 'Toast two slices of bread.', 'ब्रेडचे दोन स्लाइस भाजून घ्या.', 'ब्रेड के दो स्लाइस टोस्ट कर लीजिए।', 'easy');
INSERT INTO public.vocabulary (lesson_id, word, phonetic, part_of_speech, meaning_mr, meaning_hi, meaning_en, example_en, example_mr, example_hi, difficulty)
VALUES ('les_07', 'Morning', 'मॉर्न-इंग (ˈmɔːrnɪŋ)', 'noun', 'सकाळ', 'सुबह / प्रातःकाल', 'Early part of day before noon', 'The morning breeze feels fresh.', 'सकाळची हवा खूप आल्हाददायक वाटते.', 'सुबह की हवा बहुत ताज़ा लगती है।', 'easy');
INSERT INTO public.vocabulary (lesson_id, word, phonetic, part_of_speech, meaning_mr, meaning_hi, meaning_en, example_en, example_mr, example_hi, difficulty)
VALUES ('les_07', 'Night', 'नाइट (naɪt)', 'noun', 'रात्र', 'रात / रात्रि', 'Period of darkness between sunset and sunrise', 'Good night and sweet dreams.', 'शुभ रात्री आणि गोड स्वप्ने पडोत.', 'शुभ रात्रि और मीठे सपने।', 'easy');
INSERT INTO public.vocabulary (lesson_id, word, phonetic, part_of_speech, meaning_mr, meaning_hi, meaning_en, example_en, example_mr, example_hi, difficulty)
VALUES ('les_08', 'Home', 'होम (hoʊm)', 'noun', 'घर / निवास', 'घर', 'Place where one lives permanently', 'Welcome to our sweet home.', 'आमच्या घरात तुमचे स्वागत आहे.', 'हमारे घर में आपका स्वागत है।', 'easy');
INSERT INTO public.vocabulary (lesson_id, word, phonetic, part_of_speech, meaning_mr, meaning_hi, meaning_en, example_en, example_mr, example_hi, difficulty)
VALUES ('les_08', 'Friend', 'फ्रेंड (frɛnd)', 'noun', 'मित्र / मैत्रीण', 'दोस्त / मित्र', 'Person bonded by mutual affection', 'He is my best childhood friend.', 'तो माझा लहानपणीचा जिवाभावाचा मित्र आहे.', 'वह मेरे बचपन का पक्का दोस्त है।', 'easy');
INSERT INTO public.vocabulary (lesson_id, word, phonetic, part_of_speech, meaning_mr, meaning_hi, meaning_en, example_en, example_mr, example_hi, difficulty)
VALUES ('les_09', 'Shop', 'शॉप (ʃɒp)', 'noun', 'दुकान', 'दुकान', 'Building where goods are sold', 'The grocery shop opens at seven.', 'किराणा दुकान सकाळी सात वाजता उघडते.', 'किराने की दुकान सुबह सात बजे खुलती है।', 'easy');
INSERT INTO public.vocabulary (lesson_id, word, phonetic, part_of_speech, meaning_mr, meaning_hi, meaning_en, example_en, example_mr, example_hi, difficulty)
VALUES ('les_09', 'Fruit', 'फ्रूट (fruːt)', 'noun', 'फळ', 'फल', 'Sweet fleshy product of tree or plant', 'Apples and bananas are healthy fruits.', 'सफरचंद आणि केळी ही पौष्टिक फळे आहेत.', 'सेब और केले सेहतमंद फल हैं।', 'easy');
INSERT INTO public.vocabulary (lesson_id, word, phonetic, part_of_speech, meaning_mr, meaning_hi, meaning_en, example_en, example_mr, example_hi, difficulty)
VALUES ('les_10', 'Money', 'म-नी (ˈmʌni)', 'noun', 'पैसे / रुपये', 'पैसे / धन', 'Current medium of exchange', 'Save money for future needs.', 'भविष्यासाठी पैसे वाचवा.', 'भविष्य के लिए पैसे बचाइए।', 'easy');
INSERT INTO public.vocabulary (lesson_id, word, phonetic, part_of_speech, meaning_mr, meaning_hi, meaning_en, example_en, example_mr, example_hi, difficulty)
VALUES ('les_10', 'Rupee', 'रु-पी (ruːˈpiː)', 'noun', 'रुपया', 'रुपया', 'Basic monetary unit of India', 'One packet costs twenty rupees.', 'एका पाकिटाची किंमत वीस रुपये आहे.', 'एक पैकेट का दाम बीस रुपये है।', 'easy');
INSERT INTO public.vocabulary (lesson_id, word, phonetic, part_of_speech, meaning_mr, meaning_hi, meaning_en, example_en, example_mr, example_hi, difficulty)
VALUES ('les_12', 'Pay', 'पे (peɪ)', 'verb', 'पैसे भरणे / देणे', 'भुगतान करना / पैसे देना', 'Give money for work or goods', 'How would you like to pay?', 'तुम्ही पैसे कसे देणार?', 'आप पैसे कैसे देना चाहेंगे?', 'easy');
INSERT INTO public.vocabulary (lesson_id, word, phonetic, part_of_speech, meaning_mr, meaning_hi, meaning_en, example_en, example_mr, example_hi, difficulty)
VALUES ('les_13', 'Bus', 'बस (bʌs)', 'noun', 'बस (गाडी)', 'बस', 'Large motor vehicle carrying passengers', 'The bus for Pune is ready to leave.', 'पुण्यासाठी जाणारी बस सुटण्यासाठी तयार आहे.', 'पुणे जाने वाली बस निकलने को तैयार है।', 'easy');
INSERT INTO public.vocabulary (lesson_id, word, phonetic, part_of_speech, meaning_mr, meaning_hi, meaning_en, example_en, example_mr, example_hi, difficulty)
VALUES ('les_13', 'Train', 'ट्रेन (treɪn)', 'noun', 'आगगाडी / रेल्वे', 'रेलगाड़ी / ट्रेन', 'Series of railway carriages', 'We travelled by express train.', 'आम्ही एक्सप्रेस आगगाडीने प्रवास केला.', 'हमने एक्सप्रेस रेलगाड़ी से यात्रा की।', 'easy');
INSERT INTO public.vocabulary (lesson_id, word, phonetic, part_of_speech, meaning_mr, meaning_hi, meaning_en, example_en, example_mr, example_hi, difficulty)
VALUES ('les_14', 'Road', 'रोड (roʊd)', 'noun', 'रस्ता', 'सड़क / रास्ता', 'Wide path between places', 'Cross the road carefully.', 'रस्ता काळजीपूर्वक ओलांडा.', 'सड़क ध्यान से पार कीजिए।', 'easy');
INSERT INTO public.vocabulary (lesson_id, word, phonetic, part_of_speech, meaning_mr, meaning_hi, meaning_en, example_en, example_mr, example_hi, difficulty)
VALUES ('les_15', 'Station', 'स्टे-शन (ˈsteɪʃən)', 'noun', 'स्थानक / स्टेशन', 'स्टेशन', 'Regular stopping place on transport route', 'I am waiting at the railway station.', 'मी रेल्वे स्थानकावर वाट पाहत आहे.', 'मैं रेलवे स्टेशन पर इंतज़ार कर रहा हूँ।', 'easy');
INSERT INTO public.vocabulary (lesson_id, word, phonetic, part_of_speech, meaning_mr, meaning_hi, meaning_en, example_en, example_mr, example_hi, difficulty)
VALUES ('les_16', 'Hospital', 'हॉस-पि-टल (ˈhɒspɪtəl)', 'noun', 'दवाखाना / रुग्णालय', 'अस्पताल', 'Institution providing medical treatment', 'The government hospital is two kilometers away.', 'सरकारी रुग्णालय दोन किलोमीटर अंतरावर आहे.', 'सरकारी अस्पताल दो किलोमीटर दूर है।', 'easy');
INSERT INTO public.vocabulary (lesson_id, word, phonetic, part_of_speech, meaning_mr, meaning_hi, meaning_en, example_en, example_mr, example_hi, difficulty)
VALUES ('les_16', 'Bank', 'बँक (bæŋk)', 'noun', 'बँक', 'बैंक', 'Financial establishment', 'I need to withdraw money from the bank.', 'मला बँकेतून पैसे काढायचे आहेत.', 'मुझे बैंक से पैसे निकालने हैं।', 'easy');
INSERT INTO public.vocabulary (lesson_id, word, phonetic, part_of_speech, meaning_mr, meaning_hi, meaning_en, example_en, example_mr, example_hi, difficulty)
VALUES ('les_17', 'Work', 'वर्क (wɜːrk)', 'noun/verb', 'काम / नोकरी', 'काम / कार्य', 'Activity involving mental or physical effort', 'I start work early in the morning.', 'मी सकाळी लवकर कामाला सुरुवात करतो.', 'मैं सुबह जल्दी काम शुरू करता हूँ।', 'easy');
INSERT INTO public.vocabulary (lesson_id, word, phonetic, part_of_speech, meaning_mr, meaning_hi, meaning_en, example_en, example_mr, example_hi, difficulty)
VALUES ('les_18', 'Speak', 'स्पीक (spiːk)', 'verb', 'बोलणे', 'बोलना', 'Say words aloud', 'Speak slowly and clearly.', 'हळू आणि स्पष्ट बोला.', 'धीरे और साफ़ बोलिए।', 'easy');
INSERT INTO public.vocabulary (lesson_id, word, phonetic, part_of_speech, meaning_mr, meaning_hi, meaning_en, example_en, example_mr, example_hi, difficulty)
VALUES ('les_19', 'Experience', 'एक्स-पि-रि-यन्स (ɪkˈspɪəriəns)', 'noun', 'अनुभव', 'अनुभव / तजुर्बा', 'Knowledge acquired over time', 'I have five years of experience.', 'मला पाच वर्षांचा अनुभव आहे.', 'मुझे पाँच साल का अनुभव है।', 'medium');
INSERT INTO public.vocabulary (lesson_id, word, phonetic, part_of_speech, meaning_mr, meaning_hi, meaning_en, example_en, example_mr, example_hi, difficulty)
VALUES ('les_20', 'Send', 'सेंड (sɛnd)', 'verb', 'पाठवणे', 'भेजना', 'Cause to go or be taken to destination', 'Send me your address on WhatsApp.', 'मला तुमचा पत्ता व्हॉट्सॲपवर पाठवा.', 'मुझे अपना पता व्हाट्सएप पर भेजिए।', 'easy');
INSERT INTO public.vocabulary (lesson_id, word, phonetic, part_of_speech, meaning_mr, meaning_hi, meaning_en, example_en, example_mr, example_hi, difficulty)
VALUES ('les_21', 'Pain', 'पेन (peɪn)', 'noun', 'वेदना / दुखणे', 'दर्द / पीड़ा', 'Physical suffering or discomfort', 'Where is the pain exactly?', 'नक्की कुठे दुखत आहे?', 'सटीक कहाँ दर्द हो रहा है?', 'easy');
INSERT INTO public.vocabulary (lesson_id, word, phonetic, part_of_speech, meaning_mr, meaning_hi, meaning_en, example_en, example_mr, example_hi, difficulty)
VALUES ('les_22', 'Careful', 'केअर-फुल (ˈkɛərfʊl)', 'adjective', 'काळजीपूर्वक / सावध', 'सावधान / सतर्क', 'Taking care to avoid risk', 'Please be careful while crossing the road.', 'रस्ता ओलांडताना कृपया काळजी घ्या.', 'सड़क पार करते समय कृपया सावधान रहें।', 'easy');

-- --- 3. SENTENCE PATTERNS ---
INSERT INTO public.sentence_patterns (lesson_id, pattern_template, formula, explanation_mr, explanation_hi, explanation_en, examples)
VALUES ('les_01', 'Good {time_of_day}, {person}!', 'Good + [morning / afternoon / evening / night] + [Name / Sir / Madam]', 'वेळेनुसार कोणालाही आदराने अभिवादन करण्यासाठी हा साचा वापरा.', 'दिन के समय के अनुसार आदरपूर्वक अभिवादन करने के लिए इसका प्रयोग करें।', 'Use this to greet anyone politely based on time of day.', '[{"en":"Good morning, Sir!","mr":"शुभ सकाळ, सर!","hi":"शुभ प्रभात, सर!"},{"en":"Good evening, doctor!","mr":"शुभ संध्याकाळ, डॉक्टर!","hi":"शुभ संध्या, डॉक्टर!"}]'::jsonb);
INSERT INTO public.sentence_patterns (lesson_id, pattern_template, formula, explanation_mr, explanation_hi, explanation_en, examples)
VALUES ('les_02', 'My name is {name}.', 'My name is + [Your Name]', 'स्वतःचे नाव सांगण्यासाठी अत्यंत सोपा व प्रमाण मार्ग.', 'अपना नाम बताने का सबसे सहज और मानक तरीका।', 'The standard and polite way to introduce your name.', '[{"en":"My name is Rajesh.","mr":"माझे नाव राजेश आहे.","hi":"मेरा नाम राजेश है।"},{"en":"My name is Sunita.","mr":"माझे नाव सुनिता आहे.","hi":"मेरा नाम सुनीता है।"}]'::jsonb);
INSERT INTO public.sentence_patterns (lesson_id, pattern_template, formula, explanation_mr, explanation_hi, explanation_en, examples)
VALUES ('les_02', 'I am from {city / state}.', 'I am from + [Place Name]', 'आपले मूळ गाव किंवा शहर सांगण्यासाठी ''I am from...'' वापरा.', 'अपना मूल शहर या गाँव बताने के लिए ''I am from...'' का प्रयोग करें।', 'Used to state your hometown or place of origin.', '[{"en":"I am from Pune.","mr":"मी पुण्याचा आहे.","hi":"मैं पुणे से हूँ।"},{"en":"I am from Kolhapur.","mr":"मी कोल्हापूरचा आहे.","hi":"मैं कोल्हापुर से हूँ।"}]'::jsonb);
INSERT INTO public.sentence_patterns (lesson_id, pattern_template, formula, explanation_mr, explanation_hi, explanation_en, examples)
VALUES ('les_02', 'I am a {profession}.', 'I am a/an + [Teacher / Student / Driver / Farmer / Doctor]', 'आपण काय काम किंवा नोकरी करता हे सांगण्यासाठी.', 'आप क्या पेशा या काम करते हैं यह बताने के लिए।', 'Used to state your occupation or role.', '[{"en":"I am a teacher.","mr":"मी शिक्षक आहे.","hi":"मैं एक शिक्षक हूँ।"},{"en":"I am a shopkeeper.","mr":"मी दुकानदार आहे.","hi":"मैं एक दुकानदार हूँ।"}]'::jsonb);
INSERT INTO public.sentence_patterns (lesson_id, pattern_template, formula, explanation_mr, explanation_hi, explanation_en, examples)
VALUES ('les_03', 'How are you, {person}?', 'How are you + [Name / Sir / Brother]?', 'समोरच्या व्यक्तीला ''कसे आहात?'' विचारण्याचा सर्वात लोकप्रिय मार्ग.', 'सामने वाले का हालचाल ''आप कैसे हैं?'' पूछने का सबसे लोकप्रिय तरीका।', 'Standard informal and polite inquiry into wellbeing.', '[{"en":"How are you, Ramesh?","mr":"रमेश, कसा आहेस?","hi":"रमेश, तुम कैसे हो?"},{"en":"How are you today?","mr":"तुम्ही आज कसे आहात?","hi":"आप आज कैसे हैं?"}]'::jsonb);
INSERT INTO public.sentence_patterns (lesson_id, pattern_template, formula, explanation_mr, explanation_hi, explanation_en, examples)
VALUES ('les_03', 'I am {state}, thank you.', 'I am + [fine / good / happy / a little tired] + thank you', 'कोणी विचारल्यावर नम्रपणे उत्तर देऊन धन्यवाद म्हणणे.', 'हालचाल पूछे जाने पर विनम्रता से उत्तर देकर धन्यवाद कहना।', 'Polite response to ''how are you''.', '[{"en":"I am fine, thank you.","mr":"मी मजेत आहे, धन्यवाद.","hi":"मैं ठीक हूँ, शुक्रिया।"},{"en":"I am very good today.","mr":"मी आज खूप छान आहे.","hi":"मैं आज बहुत अच्छा हूँ।"}]'::jsonb);
INSERT INTO public.sentence_patterns (lesson_id, pattern_template, formula, explanation_mr, explanation_hi, explanation_en, examples)
VALUES ('les_04', 'Please give me {item}.', 'Please give me + [Item]', 'काहीही मागताना आदराने ''Please give me...'' म्हणा.', 'कुछ भी मांगते समय आदरपूर्वक ''Please give me...'' कहें।', 'Polite request to receive an item.', '[{"en":"Please give me water.","mr":"कृपया मला पाणी द्या.","hi":"कृपया मुझे पानी दीजिए।"},{"en":"Please give me the bill.","mr":"कृपया मला बिल द्या.","hi":"कृपया मुझे बिल दीजिए।"}]'::jsonb);
INSERT INTO public.sentence_patterns (lesson_id, pattern_template, formula, explanation_mr, explanation_hi, explanation_en, examples)
VALUES ('les_04', 'I am sorry for {reason}.', 'I am sorry for + [being late / the mistake / this]', 'आपल्याकडून चूक झाल्यास किंवा उशीर झाल्यास माफी मागणे.', 'देरी या भूल होने पर आदरपूर्वक माफ़ी मांगना।', 'Apologizing politely for an inconvenience.', '[{"en":"I am sorry for being late.","mr":"उशीर झाल्याबद्दल क्षमस्व.","hi":"देर से आने के लिए माफ़ कीजिए।"},{"en":"I am sorry for the mistake.","mr":"चुकीबद्दल माफी मागतो.","hi":"गलती के लिए माफ़ी चाहता हूँ।"}]'::jsonb);
INSERT INTO public.sentence_patterns (lesson_id, pattern_template, formula, explanation_mr, explanation_hi, explanation_en, examples)
VALUES ('les_05', 'I {action} at {time}.', 'I + [wake up / sleep / eat] + at + [6 AM / 10 PM]', 'आपली दिनचर्या आणि ठरलेली वेळ सांगण्यासाठी.', 'अपनी दैनिक दिनचर्या और समय बताने के लिए।', 'Stating daily routine and habitual times.', '[{"en":"I wake up at six in the morning.","mr":"मी सकाळी सहा वाजता उठतो.","hi":"मैं सुबह छह बजे उठता हूँ।"},{"en":"I go to bed at ten PM.","mr":"मी रात्री दहा वाजता झोपतो.","hi":"मैं रात को दस बजे सोता हूँ।"}]'::jsonb);
INSERT INTO public.sentence_patterns (lesson_id, pattern_template, formula, explanation_mr, explanation_hi, explanation_en, examples)
VALUES ('les_06', 'I like {food / drink}.', 'I like + [Item / Activity]', 'आपल्याला काय आवडते ते सांगण्यासाठी.', 'अपनी पसंद बताने के लिए ''I like...'' का प्रयोग करें।', 'Expressing personal taste or preference.', '[{"en":"I like hot tea in the morning.","mr":"मला सकाळी गरमागरम चहा आवडतो.","hi":"मुझे सुबह गर्म चाय पसंद है।"},{"en":"I like home food.","mr":"मला घरचे जेवण आवडते.","hi":"मुझे घर का खाना पसंद है।"}]'::jsonb);
INSERT INTO public.sentence_patterns (lesson_id, pattern_template, formula, explanation_mr, explanation_hi, explanation_en, examples)
VALUES ('les_07', 'What is the time now?', 'What is the time + [now / please]?', 'कोणालाही वेळ किती झाली विचारण्याचा आदर्श प्रश्न.', 'किसी से समय पूछने का सबसे सटीक सवाल।', 'Asking for the current time.', '[{"en":"What is the time now, please?","mr":"कृपया आता किती वाजले आहेत सांगाल का?","hi":"कृपया अभी क्या समय हुआ है?"}]'::jsonb);
INSERT INTO public.sentence_patterns (lesson_id, pattern_template, formula, explanation_mr, explanation_hi, explanation_en, examples)
VALUES ('les_07', 'It is {number} o''clock.', 'It is + [Number] + o''clock', 'पूर्ण तास सांगण्यासाठी (उदा. ७ वाजले, २ वाजले).', 'पूरा घंटा बताने के लिए (जैसे 7 बजे हैं, 2 बजे हैं)।', 'Stating exact hour on the clock.', '[{"en":"It is seven o''clock.","mr":"सात वाजले आहेत.","hi":"सात बजे हैं।"},{"en":"It is four o''clock in the evening.","mr":"संध्याकाळचे चार वाजले आहेत.","hi":"शाम के चार बजे हैं।"}]'::jsonb);
INSERT INTO public.sentence_patterns (lesson_id, pattern_template, formula, explanation_mr, explanation_hi, explanation_en, examples)
VALUES ('les_08', 'This is my {relative}.', 'This is my + [mother / father / brother / friend]', 'इतरांना आपल्या कुटुंबाची किंवा मित्रांची ओळख करून देणे.', 'दूसरों को अपने परिवार या दोस्तों का परिचय कराना।', 'Introducing family members to others.', '[{"en":"This is my mother.","mr":"ही माझी आई आहे.","hi":"ये मेरी माता जी हैं।"},{"en":"This is my friend Rahul.","mr":"हा माझा मित्र राहुल आहे.","hi":"यह मेरा दोस्त राहुल है।"}]'::jsonb);
INSERT INTO public.sentence_patterns (lesson_id, pattern_template, formula, explanation_mr, explanation_hi, explanation_en, examples)
VALUES ('les_09', 'Give me {quantity} of {item}.', 'Give me + [one kilo / half kilo / two packets] + of + [potatoes / milk]', 'दुकानदाराकडे वस्तूंचे वजन व प्रमाण सांगून खरेदी करणे.', 'दुकानदार से मात्रा बताकर सामान मांगना।', 'Ordering quantities at shops.', '[{"en":"Give me one kilo of onions.","mr":"मला एक किलो कांदे द्या.","hi":"मुझे एक किलो प्याज दीजिए।"},{"en":"Give me two packets of milk.","mr":"मला दुधाचे दोन पाकीट द्या.","hi":"मुझे दूध के दो पैकेट दीजिए।"}]'::jsonb);
INSERT INTO public.sentence_patterns (lesson_id, pattern_template, formula, explanation_mr, explanation_hi, explanation_en, examples)
VALUES ('les_10', 'How much is this {item}?', 'How much is this + [Item]?', 'वस्तूचा दर किंवा किंमत विचारण्यासाठी ''How much is this...'' वापरा.', 'सामान का दाम पूछने के लिए ''How much is this...'' बोलें।', 'Asking for the price of a single item.', '[{"en":"How much is this shirt?","mr":"या शर्टची किंमत किती?","hi":"यह कमीज़ कितने की है?"},{"en":"How much is one kilo of apples?","mr":"एक किलो सफरचंदाची किंमत काय?","hi":"एक किलो सेब कितने के हैं?"}]'::jsonb);
INSERT INTO public.sentence_patterns (lesson_id, pattern_template, formula, explanation_mr, explanation_hi, explanation_en, examples)
VALUES ('les_10', 'Can you reduce the price?', 'Can you reduce the price + [a little, please]?', 'भाजी मंडई किंवा दुकानात थोडा भाव कमी करण्यासाठी.', 'मोलभाव करते समय थोड़ा दाम कम करने का अनुरोध।', 'Polite bargaining request.', '[{"en":"Can you reduce the price a little?","mr":"किंमत थोडी कमी कराल का?","hi":"क्या थोड़ा दाम कम करेंगे?"}]'::jsonb);
INSERT INTO public.sentence_patterns (lesson_id, pattern_template, formula, explanation_mr, explanation_hi, explanation_en, examples)
VALUES ('les_11', 'Do you have this in {size / colour}?', 'Do you have this in + [medium / large / blue / white]?', 'दुसरे माप किंवा रंग उपलब्ध आहे का विचारणे.', 'दूसरा साइज या रंग मौजूद है क्या पूछना।', 'Inquiring about sizes and colours at clothing stores.', '[{"en":"Do you have this in medium size?","mr":"हे मिडीयम साइजमध्ये आहे का?","hi":"क्या यह मीडियम साइज में है?"},{"en":"Do you have this in black?","mr":"हे काळ्या रंगात मिळेल का?","hi":"क्या यह काले रंग में मिलेगा?"}]'::jsonb);
INSERT INTO public.sentence_patterns (lesson_id, pattern_template, formula, explanation_mr, explanation_hi, explanation_en, examples)
VALUES ('les_12', 'Do you accept {payment_method}?', 'Do you accept + [Google Pay / PhonePe / Card / Cash]?', 'पैसे देताना पेमेंट पद्धतीबद्दल विचारणे.', 'भुगतान करते समय माध्यम की पुष्टि करना।', 'Asking about accepted payment methods.', '[{"en":"Do you accept Google Pay?","mr":"गुगल पे चालेल का?","hi":"गूगल पे चलेगा क्या?"},{"en":"Do you accept credit cards?","mr":"क्रेडिट कार्ड चालेल का?","hi":"क्रेडिट कार्ड लेते हैं क्या?"}]'::jsonb);
INSERT INTO public.sentence_patterns (lesson_id, pattern_template, formula, explanation_mr, explanation_hi, explanation_en, examples)
VALUES ('les_13', 'Will you go to {destination}?', 'Will you go to + [Place Name]?', 'रिक्षा किंवा टॅक्सी चालकाला इच्छित स्थळी जाण्याविषयी विचारणे.', 'ऑटो या टैक्सी वाले से जाने के लिए पूछना।', 'Asking auto or cab drivers if they will take the ride.', '[{"en":"Will you go to the railway station?","mr":"रेल्वे स्टेशनला येणार का?","hi":"रेलवे स्टेशन चलोगे क्या?"},{"en":"Will you go by meter?","mr":"मीटरने येणार का?","hi":"मीटर से चलोगे क्या?"}]'::jsonb);
INSERT INTO public.sentence_patterns (lesson_id, pattern_template, formula, explanation_mr, explanation_hi, explanation_en, examples)
VALUES ('les_14', 'Excuse me, where is {landmark}?', 'Excuse me, where is + [the hospital / the bank / the bus stop]?', 'रस्त्याने जाताना अनोळखी व्यक्तीला पत्ता विचारणे.', 'सड़क पर किसी से रास्ता या प्रमुख स्थान पूछना।', 'Polite inquiry for directions to a place.', '[{"en":"Excuse me, where is the nearest ATM?","mr":"ऐका ना, जवळचे एटीएम कुठे आहे?","hi":"सुनिए, सबसे नज़दीकी एटीएम कहाँ है?"},{"en":"Where is the government hospital?","mr":"सरकारी रुग्णालय कुठे आहे?","hi":"सरकारी अस्पताल कहाँ है?"}]'::jsonb);
INSERT INTO public.sentence_patterns (lesson_id, pattern_template, formula, explanation_mr, explanation_hi, explanation_en, examples)
VALUES ('les_14', 'Go straight and turn {direction}.', 'Go straight and turn + [left / right]', 'रस्ता दाखवताना सरळ जाऊन डावीकडे किंवा उजवीकडे वळायला सांगणे.', 'रास्ता बताते समय सीधा जाकर मुड़ने का निर्देश।', 'Giving street direction instructions.', '[{"en":"Go straight and turn left at the signal.","mr":"सरळ जा आणि सिग्नलवर डावीकडे वळा.","hi":"सीधे जाइए और सिग्नल पर बाएं मुड़िए।"}]'::jsonb);
INSERT INTO public.sentence_patterns (lesson_id, pattern_template, formula, explanation_mr, explanation_hi, explanation_en, examples)
VALUES ('les_15', 'Which platform does the train to {destination} arrive?', 'Which platform + [does the train leave / arrive]?', 'रेल्वे स्थानकावर फलाट क्रमांक विचारणे.', 'रेलवे स्टेशन पर प्लेटफॉर्म नंबर की जानकारी लेना।', 'Asking for platform numbers at stations.', '[{"en":"Which platform does the Mumbai train arrive?","mr":"मुंबईची गाडी कोणत्या फलाटावर येईल?","hi":"मुंबई ट्रेन किस प्लेटफॉर्म पर आएगी?"}]'::jsonb);
INSERT INTO public.sentence_patterns (lesson_id, pattern_template, formula, explanation_mr, explanation_hi, explanation_en, examples)
VALUES ('les_17', 'I have completed the {task}.', 'I have completed + [the report / the work / this file]', 'कार्यालयात किंवा कामावर काम पूर्ण झाल्याची माहिती देणे.', 'दफ्तर में काम पूरा होने की सूचना देना।', 'Reporting task completion to a manager or peer.', '[{"en":"I have completed the task, Sir.","mr":"सर, मी काम पूर्ण केले आहे.","hi":"सर, मैंने काम पूरा कर लिया है।"}]'::jsonb);
INSERT INTO public.sentence_patterns (lesson_id, pattern_template, formula, explanation_mr, explanation_hi, explanation_en, examples)
VALUES ('les_18', 'May I speak to {person}, please?', 'May I speak to + [Name] + please?', 'फोनवर कोणाशीही बोलण्याची परवानगी अत्यंत आदराने मागणे.', 'फोन पर किसी से बात करने का अत्यंत सभ्य अनुरोध।', 'Formal and courteous phone greeting.', '[{"en":"May I speak to Mr. Sharma, please?","mr":"माझे श्री. शर्मांशी बोलणे होईल का कृपया?","hi":"क्या मेरी श्री शर्मा जी से बात हो सकती है कृपया?"}]'::jsonb);
INSERT INTO public.sentence_patterns (lesson_id, pattern_template, formula, explanation_mr, explanation_hi, explanation_en, examples)
VALUES ('les_21', 'I have a {symptom}.', 'I have a + [headache / stomach ache / fever / cold]', 'डॉक्टरांना स्वतःचा त्रास किंवा दुखणे सांगण्यासाठी.', 'डॉक्टर को अपनी बीमारी या लक्षण बताने के लिए।', 'Stating physical symptoms to a doctor or pharmacist.', '[{"en":"I have a severe headache.","mr":"माझे डोके खूप दुखत आहे.","hi":"मुझे बहुत तेज़ सिरदर्द है।"},{"en":"I have a fever since morning.","mr":"मला सकाळपासून ताप आहे.","hi":"मुझे सुबह से बुखार है।"}]'::jsonb);
INSERT INTO public.sentence_patterns (lesson_id, pattern_template, formula, explanation_mr, explanation_hi, explanation_en, examples)
VALUES ('les_21', 'How many times a day should I take this?', 'How many times a day + [should I take this medicine]?', 'औषध दिवसातून किती वेळा घ्यायचे हे मेडिकल स्टोअरमध्ये विचारणे.', 'दवा दिन में कितनी बार लेनी है यह पूछना।', 'Asking medication dosage instructions.', '[{"en":"How many times a day should I take this syrup?","mr":"हे औषध दिवसातून किती वेळा घ्यायचे?","hi":"यह सीरप दिन में कितनी बार लेना है?"}]'::jsonb);
INSERT INTO public.sentence_patterns (lesson_id, pattern_template, formula, explanation_mr, explanation_hi, explanation_en, examples)
VALUES ('les_22', 'Please help me, I have lost my {belonging}!', 'Please help me + [I have lost my bag / phone / wallet]', 'आपत्कालीन प्रसंगी तत्काळ मदतीची याचना करणे.', 'संकट के समय तुरंत मदद की गुहार लगाना।', 'Urgent emergency request.', '[{"en":"Please help me, I have lost my purse!","mr":"कृपया मदत करा, माझे पाकीट हरवले आहे!","hi":"कृपया मदद कीजिए, मेरा बटुआ खो गया है!"}]'::jsonb);
INSERT INTO public.sentence_patterns (lesson_id, pattern_template, formula, explanation_mr, explanation_hi, explanation_en, examples)
VALUES ('les_03', 'What about you?', 'What about you?', 'स्वतःचे उत्तर दिल्यानंतर समोरच्याची विचारपूस करण्यासाठी ''तुम्ही कसे आहात?''', 'अपना हाल बताने के बाद सामने वाले से पूछना ''और आप?''', 'Returning the question naturally to keep conversation flowing.', '[{"en":"I am fine. What about you?","mr":"मी मजेत आहे. तुम्ही कसे आहात?","hi":"मैं ठीक हूँ। और आप कैसे हैं?"}]'::jsonb);
INSERT INTO public.sentence_patterns (lesson_id, pattern_template, formula, explanation_mr, explanation_hi, explanation_en, examples)
VALUES ('les_11', 'Where is the {facility}?', 'Where is the + [trial room / washroom / entrance]?', 'दुकानात किंवा मॉलमध्ये सोयीसुविधांची जागा विचारणे.', 'दुकान या मॉल में सुविधाओं की जगह पूछना।', 'Inquiring about facilities in a building.', '[{"en":"Where is the washroom, please?","mr":"शौचालय कुठे आहे कृपया?","hi":"कृपया वॉशरूम कहाँ है?"}]'::jsonb);
INSERT INTO public.sentence_patterns (lesson_id, pattern_template, formula, explanation_mr, explanation_hi, explanation_en, examples)
VALUES ('les_19', 'I have {number} years of experience in {field}.', 'I have + [Number] + years of experience in + [sales / teaching / driving / cooking]', 'मुलाखतीत कामाचा अनुभव आत्मविश्वासाने सांगण्यासाठी.', 'इंटरव्यू में अपने कार्य अनुभव को आत्मविश्वास से प्रस्तुत करना।', 'Stating professional experience clearly.', '[{"en":"I have three years of experience in sales.","mr":"मला विक्री क्षेत्रात तीन वर्षांचा अनुभव आहे.","hi":"मुझे सेल्स के क्षेत्र में तीन साल का अनुभव है।"}]'::jsonb);

-- --- 4. GRAMMAR CONCEPTS ---
INSERT INTO public.grammar_concepts (id, title_en, title_mr, title_hi, explanation_mr, explanation_hi, explanation_en, formula, contrastive_tips, examples)
VALUES ('grm_01', 'To Be: Is, Am, Are', 'आहे / आहोत / आहेस (Is, Am, Are चा वापर)', 'हैं / हूँ / हो (Is, Am, Are का उपयोग)', 'मराठीत ''मी आहे'', ''तो आहे'', ''आम्ही आहोत'' असे आपण बोलतो. इंग्रजीत ''I'' सोबत नेहमी ''am'', ''He/She/It'' सोबत ''is'', आणि ''We/You/They'' सोबत ''are'' वापरतात.', 'हिंदी में जैसे ''मैं हूँ'', ''वह है'', ''हम हैं'' होता है, वैसे अंग्रेजी में I के साथ am, एकवचन (He/She) के साथ is, और बहुवचन/You के साथ are लगता है।', 'Forms of the verb ''to be'' in the present tense matching subjects.', 'I am | He/She/It is | We/You/They are', 'मराठीतील चूक टाळा: ''I happy'' असे कधीही म्हणू नका, नेहमी ''I am happy'' (मी आनंदी आहे) म्हणा.', '[{"en":"I am ready.","mr":"मी तयार आहे.","hi":"मैं तैयार हूँ।"},{"en":"She is a doctor.","mr":"ती डॉक्टर आहे.","hi":"वह डॉक्टर है।"},{"en":"They are my friends.","mr":"ते माझे मित्र आहेत.","hi":"वे मेरे दोस्त हैं।"}]'::jsonb)
ON CONFLICT (id) DO UPDATE SET title_en = EXCLUDED.title_en;
INSERT INTO public.grammar_concepts (id, title_en, title_mr, title_hi, explanation_mr, explanation_hi, explanation_en, formula, contrastive_tips, examples)
VALUES ('grm_02', 'Possession: Have vs Has', 'माझ्याकडे आहे (Have आणि Has मधील फरक)', 'मेरे पास है (Have और Has का उपयोग)', 'आपल्याकडे काहीतरी आहे (उदा. माझ्याकडे गाडी आहे, पुस्तक आहे) हे सांगताना Have किंवा Has वापरतात. I, We, You, They सोबत ''have'' आणि He, She, It सोबत ''has'' लागते.', 'जब कुछ आपके पास होता है (जैसे मेरे पास कलम है), तो have या has का प्रयोग होता है। I/You/We/They के साथ have, He/She/It के साथ has।', 'Expressing possession and ownership in present tense.', 'I/We/You/They have + Object | He/She/It has + Object', 'मराठीत आपण ''माझ्याजवळ आहे'' म्हणतो, इंग्रजीत ''Me have'' म्हणू नका, नेहमी ''I have'' म्हणा.', '[{"en":"I have a two-wheeler.","mr":"माझ्याकडे दुचाकी आहे.","hi":"मेरे पास दोपहिया वाहन है।"},{"en":"He has a mobile phone.","mr":"त्याच्याकडे मोबाईल फोन आहे.","hi":"उसके पास मोबाइल फोन है।"}]'::jsonb)
ON CONFLICT (id) DO UPDATE SET title_en = EXCLUDED.title_en;
INSERT INTO public.grammar_concepts (id, title_en, title_mr, title_hi, explanation_mr, explanation_hi, explanation_en, formula, contrastive_tips, examples)
VALUES ('grm_03', 'Simple Present: Routine Actions', 'रोजच्या सवयी (Simple Present Tense)', 'रोज की आदतें (Simple Present Tense)', 'आपण रोज जे काम करतो (उठणे, खाणे, जाणे), त्यासाठी मुख्य क्रियापद वापरा. पण He किंवा She असेल तर क्रियापदाला ''s'' किंवा ''es'' लावावे लागते (उदा. He works).', 'दैनिक आदतों के लिए क्रिया का मूल रूप उपयोग होता है। लेकिन He/She के साथ क्रिया में s/es जुड़ता है (जैसे He works, She eats)।', 'Describing daily routines, habits, and universal truths.', 'Subject + Verb(base / +s/es) + Object', 'लक्षात ठेवा: ''He work'' चुकीचे आहे, बरोबर वाक्य ''He works'' (तो काम करतो) आहे.', '[{"en":"I wake up at six.","mr":"मी सहा वाजता उठतो.","hi":"मैं छह बजे उठता हूँ।"},{"en":"She drinks tea every morning.","mr":"ती दररोज सकाळी चहा पिते.","hi":"वह रोज़ सुबह चाय पीती है।"}]'::jsonb)
ON CONFLICT (id) DO UPDATE SET title_en = EXCLUDED.title_en;
INSERT INTO public.grammar_concepts (id, title_en, title_mr, title_hi, explanation_mr, explanation_hi, explanation_en, formula, contrastive_tips, examples)
VALUES ('grm_04', 'Ability & Permission: Can and Could', 'शक्य असणे व विनंती (Can आणि Could)', 'योग्यता और विनम्र निवेदन (Can और Could)', 'एखादी गोष्ट करू शकणे (मी इंग्रजी बोलू शकतो) यासाठी ''Can'' वापरा. अधिक आदराने परवानगी मागण्यासाठी ''Could'' वापरा.', 'कुछ कर सकने की क्षमता के लिए Can, और अधिक विनम्र अनुरोध के लिए Could का प्रयोग करें।', 'Can denotes ability; Could makes polite requests.', 'Can / Could + Base Verb', 'दुकान किंवा प्रवासात ''Could you please help me?'' वापरल्याने समोरचा अत्यंत सन्मानाने मदत करतो.', '[{"en":"I can speak simple English.","mr":"मी सोपे इंग्रजी बोलू शकतो.","hi":"मैं सरल अंग्रेजी बोल सकता हूँ।"},{"en":"Could you please give me water?","mr":"कृपया मला पाणी द्याल का?","hi":"क्या आप कृपया मुझे पानी देंगे?"}]'::jsonb)
ON CONFLICT (id) DO UPDATE SET title_en = EXCLUDED.title_en;
INSERT INTO public.grammar_concepts (id, title_en, title_mr, title_hi, explanation_mr, explanation_hi, explanation_en, formula, contrastive_tips, examples)
VALUES ('grm_05', 'Asking Questions with Do and Does', 'प्रश्न विचारणे (Do आणि Does चा वापर)', 'सवाल पूछना (Do और Does का उपयोग)', 'इंग्रजीत प्रश्न विचारताना वाक्याच्या सुरुवातीला Do किंवा Does लावावे लागते. ''Do you speak English?'' (तुम्ही इंग्रजी बोलता का?).', 'वर्तमान काल में सवाल पूछते समय Do या Does से वाक्य शुरू होता है, जैसे ''Do you like tea?'' (क्या आपको चाय पसंद है?)।', 'Forming yes/no questions in the simple present tense.', 'Do/Does + Subject + Base Verb + ...?', 'मराठीत आपण शेवटी ''का?'' लावतो. इंग्रजीत सुरुवातीला ''Do/Does'' येते, क्रियापदाचे रूप साधे राहते.', '[{"en":"Do you know this address?","mr":"तुम्हाला हा पत्ता माहित आहे का?","hi":"क्या आपको यह पता मालूम है?"},{"en":"Does he work in Pune?","mr":"तो पुण्यात काम करतो का?","hi":"क्या वह पुणे में काम करता है?"}]'::jsonb)
ON CONFLICT (id) DO UPDATE SET title_en = EXCLUDED.title_en;
INSERT INTO public.grammar_concepts (id, title_en, title_mr, title_hi, explanation_mr, explanation_hi, explanation_en, formula, contrastive_tips, examples)
VALUES ('grm_06', 'Past Events: Was, Were & Did', 'भूतकाळ: काल काय घडले (Was, Were, Did)', 'बीती बातें (Was, Were और Did)', 'घडून गेलेल्या गोष्टी सांगताना Was (एकवचन) आणि Were (अनेकवचन) वापरतात. प्रश्न विचारताना ''Did'' वापरतात.', 'बीते हुए समय की बात बताने के लिए Was (था/थी) और Were (थे) का प्रयोग होता है।', 'Expressing past state of being and actions.', 'Subject + was/were + Adjective/Noun | Did + Subject + Verb?', '''Did'' सोबत नेहमी क्रियापदाचे पहिले रूप येते: ''Did you go?'' म्हणा, ''Did you went'' नाही.', '[{"en":"I was in the office yesterday.","mr":"मी काल कार्यालयात होतो.","hi":"मैं कल दफ्तर में था।"},{"en":"Did you call me?","mr":"तुम्ही मला फोन केला होता का?","hi":"क्या आपने मुझे फोन किया था?"}]'::jsonb)
ON CONFLICT (id) DO UPDATE SET title_en = EXCLUDED.title_en;
INSERT INTO public.grammar_concepts (id, title_en, title_mr, title_hi, explanation_mr, explanation_hi, explanation_en, formula, contrastive_tips, examples)
VALUES ('grm_07', 'Future: Will for Promises & Plans', 'भविष्यकाळ: उद्या काय करणार (Will चा वापर)', 'भविष्य काल (Will का उपयोग)', 'उद्या किंवा भविष्यात काय करणार हे सांगण्यासाठी क्रियापदाच्या आधी ''Will'' लावा (उदा. I will come - मी येईन).', 'आने वाले समय या वादे के लिए क्रिया के आगे ''Will'' लगाएँ (जैसे I will help - मैं मदद करूँगा)।', 'Expressing future intentions and promises.', 'Subject + will + Base Verb', 'Will सर्व कर्त्यांसाठी (I, You, He, She, We, They) सारखेच राहते, त्यामुळे वापरणे अतिशय सोपे आहे.', '[{"en":"I will meet you tomorrow.","mr":"मी तुम्हाला उद्या भेटेन.","hi":"मैं आपसे कल मिलूँगा।"},{"en":"The bus will arrive soon.","mr":"बस लवकरच येईल.","hi":"बस जल्द ही आएगी।"}]'::jsonb)
ON CONFLICT (id) DO UPDATE SET title_en = EXCLUDED.title_en;
INSERT INTO public.grammar_concepts (id, title_en, title_mr, title_hi, explanation_mr, explanation_hi, explanation_en, formula, contrastive_tips, examples)
VALUES ('grm_08', 'Prepositions of Place: In, On, At', 'जागेचे शब्द: In, On, At (आत, वर, ठिकाणी)', 'स्थान के शब्द: In, On, At (में, पर, जगह)', 'मोठ्या शहरासाठी किंवा आत असण्यासाठी ''In'' (In Pune, In the room), पृष्ठभागावर असण्यासाठी ''On'' (On the table), आणि विशिष्ट जागेसाठी ''At'' (At the bus stop) वापरा.', 'शहर या बंद जगह के लिए ''In'', किसी सतह के ऊपर ''On'', और किसी निश्चित बिंदु के लिए ''At'' लगाएँ।', 'Prepositions showing location and physical space.', 'In [city / room] | On [table / floor] | At [station / home]', '''In bus stop'' चुकीचे आहे, नेहमी ''at the bus stop'' (बस थांब्यावर) म्हणा.', '[{"en":"I live in Mumbai.","mr":"मी मुंबईत राहतो.","hi":"मैं मुंबई में रहता हूँ।"},{"en":"The keys are on the table.","mr":"चाव्या टेबलवर आहेत.","hi":"चाबियाँ मेज़ पर हैं।"},{"en":"I am waiting at the station.","mr":"मी स्टेशनवर थांबलो आहे.","hi":"मैं स्टेशन पर रुका हूँ।"}]'::jsonb)
ON CONFLICT (id) DO UPDATE SET title_en = EXCLUDED.title_en;
INSERT INTO public.grammar_concepts (id, title_en, title_mr, title_hi, explanation_mr, explanation_hi, explanation_en, formula, contrastive_tips, examples)
VALUES ('grm_09', 'Plurals & Suffixes (-s, -es)', 'एकवचन आणि अनेकवचन (Plurals)', 'एकवचन और बहुवचन (Plurals)', 'एकापेक्षा जास्त वस्तू दाखवण्यासाठी इंग्रजीत शब्दाच्या शेवटी ''s'' किंवा ''es'' जोडतात (उदा. Book -> Books, Potato -> Potatoes).', 'एक से अधिक वस्तुओं के लिए शब्द के अंत में s या es जोड़ते हैं (जैसे Apple -> Apples, Glass -> Glasses)।', 'Plural nouns formation with regular rules.', 'Noun + s / es', 'काही शब्द बदलत नाहीत किंवा अनियमित असतात: Child चे अनेकवचन Children होते, Childs नाही.', '[{"en":"One rupee, ten rupees.","mr":"एक रुपया, दहा रुपये.","hi":"एक रुपया, दस रुपये।"},{"en":"Two glasses of water.","mr":"दोन ग्लास पाणी.","hi":"दो गिलास पानी।"}]'::jsonb)
ON CONFLICT (id) DO UPDATE SET title_en = EXCLUDED.title_en;
INSERT INTO public.grammar_concepts (id, title_en, title_mr, title_hi, explanation_mr, explanation_hi, explanation_en, formula, contrastive_tips, examples)
VALUES ('grm_10', 'Continuous Actions: -ing', 'चालू क्रिया (क्रियापदाला -ing लावणे)', 'चल रही क्रियाएँ (-ing का प्रयोग)', 'जे काम आता या क्षणी चालू आहे (उदा. खात आहे, जात आहे), त्यासाठी am/is/are नंतर क्रियापदाला ''-ing'' लावा.', 'जो काम अभी इसी वक्त हो रहा है, उसके लिए am/is/are के साथ verb में ing जोड़ें।', 'Describing actions happening right now in real time.', 'Subject + is/am/are + Verb-ing', 'कधीही ''I going'' अर्धवट बोलू नका, ''I am going'' (मी जात आहे) पूर्ण बोला.', '[{"en":"I am learning English with Saathi.","mr":"मी साथीसोबत इंग्रजी शिकत आहे.","hi":"मैं साथी के साथ अंग्रेजी सीख रहा हूँ।"},{"en":"The rain is falling.","mr":"पाऊस पडत आहे.","hi":"बारिश हो रही है।"}]'::jsonb)
ON CONFLICT (id) DO UPDATE SET title_en = EXCLUDED.title_en;

-- --- 5. SCENARIOS (AI TUTOR) ---
INSERT INTO public.scenarios (id, title_en, title_mr, title_hi, context_en, context_mr, context_hi, ai_role, user_role, initial_prompt, target_phrases, difficulty)
VALUES ('scen_01', 'At the Vegetable Market', 'भाजी मंडईत कांदे-बटाटे खरेदी', 'सब्जी मंडी में खरीदारी', 'You are visiting a local sabzi vendor. Practice asking for fresh vegetables, prices per kilo, and paying via UPI.', 'तुम्ही भाजीच्या दुकानात आहात. ताज्या भाज्या, प्रति किलो भाव विचारणे आणि ऑनलाईन पैसे देण्याचा सराव करा.', 'आप सब्जी वाले के पास हैं। ताज़ी सब्जियाँ, किलो का भाव और ऑनलाइन भुगतान करने का अभ्यास करें।', 'Friendly local vegetable vendor (Bhajiwala)', 'Customer buying daily vegetables', 'Namaste! Welcome to my shop. Today we have very fresh potatoes, onions, and red tomatoes. What would you like to buy?', '["How much is one kilo?","Give me two kilos","Do you accept Google Pay?","Please give fresh ones"]'::jsonb, 'easy')
ON CONFLICT (id) DO UPDATE SET title_en = EXCLUDED.title_en;
INSERT INTO public.scenarios (id, title_en, title_mr, title_hi, context_en, context_mr, context_hi, ai_role, user_role, initial_prompt, target_phrases, difficulty)
VALUES ('scen_02', 'Booking an Auto-Rickshaw', 'रिक्षा पकडणे व मीटरने प्रवास करणे', 'ऑटो-रिक्शा लेना और मीटर की बात करना', 'You are outside a busy bus stand and need an auto ride to the railway station.', 'तुम्ही बस स्टँडबाहेर आहात आणि तुम्हाला रेल्वे स्टेशनला जाण्यासाठी रिक्षा करायची आहे.', 'आप बस स्टैंड के बाहर हैं और रेलवे स्टेशन जाने के लिए ऑटो लेना चाहते हैं।', 'Auto-rickshaw driver in Pune', 'Commuter needing a ride', 'Yes brother, where do you want to go? Should we start?', '["Will you go to the station?","Will you go by meter?","Please drop me here","How much fare?"]'::jsonb, 'easy')
ON CONFLICT (id) DO UPDATE SET title_en = EXCLUDED.title_en;
INSERT INTO public.scenarios (id, title_en, title_mr, title_hi, context_en, context_mr, context_hi, ai_role, user_role, initial_prompt, target_phrases, difficulty)
VALUES ('scen_03', 'Visiting a Doctor''s Clinic', 'डॉक्टरांच्या दवाखान्यात तपासणी', 'डॉक्टर के क्लिनिक में परामर्श', 'You have a slight fever and headache. Explain your symptoms gently to the doctor.', 'तुम्हाला थोडा ताप आणि डोकेदुखी आहे. डॉक्टरांना तुमचा त्रास शांतपणे समजावून सांगा.', 'आपको हल्का बुखार और सिरदर्द है। डॉक्टर को अपनी परेशानी आराम से बताइए।', 'Caring and patient family physician', 'Patient seeking medical advice', 'Hello, please sit down. How can I help you today? What troubles are you having?', '["I have a headache","I have a fever since yesterday","How many times a day?","Thank you doctor"]'::jsonb, 'medium')
ON CONFLICT (id) DO UPDATE SET title_en = EXCLUDED.title_en;
INSERT INTO public.scenarios (id, title_en, title_mr, title_hi, context_en, context_mr, context_hi, ai_role, user_role, initial_prompt, target_phrases, difficulty)
VALUES ('scen_04', 'At the Local Chai Stall', 'चहाच्या टपरीवर गरमागरम चहा मागणे', 'चाय की टपरी पर बातचीत', 'Order special cutting chai with less sugar and crispy biscuits.', 'कमी साखरेचा स्पेशल कटिंग चहा आणि बिस्किटे मागण्याचा आनंद घ्या.', 'कम चीनी वाली स्पेशल कटिंग चाय और बिस्कुट का ऑर्डर दीजिए।', 'Cheerful tea stall owner (Chaiwala)', 'Customer having morning tea', 'Good morning! Fresh ginger tea is brewing. How many cups should I pour for you?', '["One cup of tea, please","Less sugar for me","Do you have biscuits?","How much for the tea?"]'::jsonb, 'easy')
ON CONFLICT (id) DO UPDATE SET title_en = EXCLUDED.title_en;
INSERT INTO public.scenarios (id, title_en, title_mr, title_hi, context_en, context_mr, context_hi, ai_role, user_role, initial_prompt, target_phrases, difficulty)
VALUES ('scen_05', 'Asking Directions to the Bank', 'रस्त्याने जाताना बँकेचा पत्ता विचारणे', 'सड़क पर बैंक का रास्ता पूछना', 'You are looking for State Bank of India in a busy market lane.', 'तुम्ही गर्दीच्या रस्त्यावर स्टेट बँक ऑफ इंडिया शोधत आहात.', 'आप बाज़ार में स्टेट बैंक ऑफ इंडिया खोज रहे हैं।', 'Helpful pedestrian walking by', 'Person seeking directions', 'Yes? Can I help you with something?', '["Excuse me, where is the bank?","Is it walking distance?","Should I go straight?","Thank you very much"]'::jsonb, 'easy')
ON CONFLICT (id) DO UPDATE SET title_en = EXCLUDED.title_en;
INSERT INTO public.scenarios (id, title_en, title_mr, title_hi, context_en, context_mr, context_hi, ai_role, user_role, initial_prompt, target_phrases, difficulty)
VALUES ('scen_06', 'Simple Job Interview Practice', 'नोकरीच्या मुलाखतीचा सराव', 'सरल नौकरी इंटरव्यू का अभ्यास', 'Practice introducing yourself, your work experience, and your willingness to work hard.', 'स्वतःची ओळख, कामाचा अनुभव आणि मेहनत करण्याची तयारी आत्मविश्वासाने सांगा.', 'अपना परिचय, कार्य अनुभव और मेहनत करने का जज्बा प्रस्तुत करें।', 'Kind and professional HR interviewer', 'Job applicant', 'Good morning! Please make yourself comfortable. Could you introduce yourself briefly?', '["My name is...","I have experience in...","I am a hardworking person","Thank you for the opportunity"]'::jsonb, 'medium')
ON CONFLICT (id) DO UPDATE SET title_en = EXCLUDED.title_en;
INSERT INTO public.scenarios (id, title_en, title_mr, title_hi, context_en, context_mr, context_hi, ai_role, user_role, initial_prompt, target_phrases, difficulty)
VALUES ('scen_07', 'At the Railway Ticket Counter', 'रेल्वे तिकीट खिडकीवर चौकशी', 'रेलवे टिकट काउंटर पर बातचीत', 'Book two tickets to Mumbai and ask for train arrival platform.', 'मुंबईसाठी दोन तिकिटे मागणे आणि गाडी कोणत्या फलाटावर येईल ते विचारणे.', 'मुंबई के लिए दो टिकट लेना और ट्रेन का प्लेटफॉर्म पूछना।', 'Railway booking clerk', 'Passenger booking train tickets', 'Next in line, please! Where do you want to travel?', '["Two tickets to Mumbai, please","Which platform does it arrive?","What is the train time?","Here is the money"]'::jsonb, 'medium')
ON CONFLICT (id) DO UPDATE SET title_en = EXCLUDED.title_en;
INSERT INTO public.scenarios (id, title_en, title_mr, title_hi, context_en, context_mr, context_hi, ai_role, user_role, initial_prompt, target_phrases, difficulty)
VALUES ('scen_08', 'Buying Clothes at a Shop', 'कपड्यांच्या दुकानात शर्ट खरेदी', 'कपड़ों की दुकान पर खरीदारी', 'Select a comfortable cotton shirt, check medium size, and ask for the trial room.', 'सुती शर्ट निवडणे, योग्य माप पाहणे आणि ट्रायल रूम कुठे आहे ते विचारणे.', 'सूती कमीज़ चुनना, साइज देखना और ट्रायल रूम पूछना।', 'Friendly retail sales assistant', 'Shopper looking for clothes', 'Hello Sir! Welcome. Are you looking for shirts, trousers, or traditional wear today?', '["Do you have this in medium?","I want cotton fabric","Where is the trial room?","Can I see other colours?"]'::jsonb, 'easy')
ON CONFLICT (id) DO UPDATE SET title_en = EXCLUDED.title_en;
INSERT INTO public.scenarios (id, title_en, title_mr, title_hi, context_en, context_mr, context_hi, ai_role, user_role, initial_prompt, target_phrases, difficulty)
VALUES ('scen_09', 'Ordering at a Fast Food Counter', 'कॅफे किंवा स्नॅक काउंटरवर ऑर्डर देणे', 'कैफे या स्नैक काउंटर पर ऑर्डर देना', 'Order a sandwich, cold drink, and ask for the bill.', 'सँडविच आणि शीतपेयाची ऑर्डर देणे व बिल मागणे.', 'सैंडविच और कोल्ड ड्रिंक का ऑर्डर देना और बिल मांगना।', 'Counter staff at a cafe', 'Customer placing an order', 'Hi there! What can I get started for you today?', '["One vegetable sandwich, please","Make it less spicy","Can I have the bill?","I will pay by UPI"]'::jsonb, 'easy')
ON CONFLICT (id) DO UPDATE SET title_en = EXCLUDED.title_en;
INSERT INTO public.scenarios (id, title_en, title_mr, title_hi, context_en, context_mr, context_hi, ai_role, user_role, initial_prompt, target_phrases, difficulty)
VALUES ('scen_10', 'Answering an Important Phone Call', 'कार्यालयाचा फोन उचलणे व उत्तर देणे', 'दफ्तर का फोन सुनना और जवाब देना', 'A coworker calls asking for updates on today''s tasks.', 'सहकाऱ्याने कामाच्या अपडेटसाठी फोन केला असता अदबीने उत्तर देणे.', 'काम के सिलसिले में आए फोन पर शालीनता से बात करना।', 'Colleague calling from office', 'Employee taking the call', 'Hello, good morning! Is this a good time to speak about today''s schedule?', '["Yes, please go ahead","I have finished the report","I will email it shortly","Thank you for calling"]'::jsonb, 'medium')
ON CONFLICT (id) DO UPDATE SET title_en = EXCLUDED.title_en;

-- --- 6. QUIZ QUESTIONS ---
INSERT INTO public.quiz_questions (lesson_id, question_type, prompt_en, prompt_mr, prompt_hi, options, correct_answer, explanation_mr, explanation_hi)
VALUES ('les_01', 'multiple_choice', 'What should you say to greet someone in the morning?', 'सकाळी कोणाला अभिवादन करताना काय म्हणावे?', 'सुबह किसी को अभिवादन करते समय क्या कहना चाहिए?', '["Good night","Good morning","Goodbye","Excuse me"]'::jsonb, 'Good morning', 'सकाळी उठल्यापासून दुपारपर्यंत ''Good morning'' (शुभ सकाळ) म्हटले जाते.', 'सुबह से दोपहर तक ''Good morning'' (शुभ प्रभात) कहा जाता है।');
INSERT INTO public.quiz_questions (lesson_id, question_type, prompt_en, prompt_mr, prompt_hi, options, correct_answer, explanation_mr, explanation_hi)
VALUES ('les_01', 'word_order', 'Arrange the words: [meet / to / Nice / you]', 'शब्दांची योग्य रचना करा: [भेटून आनंद झाला]', 'शब्दों को सही क्रम में लगाएँ: [आपसे मिलकर खुशी हुई]', '["Nice","to","meet","you"]'::jsonb, 'Nice to meet you', '''Nice to meet you'' म्हणजे ''तुम्हाला भेटून आनंद झाला''.', '''Nice to meet you'' का अर्थ है ''आपसे मिलकर खुशी हुई''।');
INSERT INTO public.quiz_questions (lesson_id, question_type, prompt_en, prompt_mr, prompt_hi, options, correct_answer, explanation_mr, explanation_hi)
VALUES ('les_02', 'fill_blank', 'My name _____ Rahul.', 'माझे नाव राहुल आहे.', 'मेरा नाम राहुल है।', '["is","am","are","were"]'::jsonb, 'is', '''My name'' एकवचन असल्यामुळे ''is'' येईल.', '''My name'' एकवचन है इसलिए ''is'' आएगा।');
INSERT INTO public.quiz_questions (lesson_id, question_type, prompt_en, prompt_mr, prompt_hi, options, correct_answer, explanation_mr, explanation_hi)
VALUES ('les_02', 'multiple_choice', 'How do you say ''मी पुण्यात राहतो'' in English?', '''मी पुण्यात राहतो'' हे इंग्रजीत कसे म्हणाल?', '''मैं पुणे में रहता हूँ'' अंग्रेजी में कैसे कहेंगे?', '["I live in Pune","I go Pune","I from Pune","I Pune living"]'::jsonb, 'I live in Pune', '''Live in'' म्हणजे राहणे, म्हणून ''I live in Pune'' योग्य आहे.', '''Live in'' का अर्थ रहना होता है, इसलिए ''I live in Pune'' सही है।');
INSERT INTO public.quiz_questions (lesson_id, question_type, prompt_en, prompt_mr, prompt_hi, options, correct_answer, explanation_mr, explanation_hi)
VALUES ('les_03', 'multiple_choice', 'If someone asks ''How are you?'', what is the best polite answer?', 'कोणी ''How are you?'' विचारल्यास सर्वात छान उत्तर कोणते?', 'यदि कोई ''How are you?'' पूछे, तो सबसे अच्छा उत्तर क्या होगा?', '["I am fine, thank you","Who are you?","No thank you","Go away"]'::jsonb, 'I am fine, thank you', '''I am fine, thank you'' (मी मजेत आहे, धन्यवाद) हे सर्वात नम्र उत्तर आहे.', '''I am fine, thank you'' सबसे शालीन उत्तर माना जाता है।');
INSERT INTO public.quiz_questions (lesson_id, question_type, prompt_en, prompt_mr, prompt_hi, options, correct_answer, explanation_mr, explanation_hi)
VALUES ('les_04', 'fill_blank', '_____ give me a glass of water.', 'कृपया मला एक ग्लास पाणी द्या.', 'कृपया मुझे एक गिलास पानी दीजिए।', '["Please","Sorry","Bye","What"]'::jsonb, 'Please', 'नम्रपणे विनंती करताना ''Please'' (कृपया) ने सुरुवात करतात.', 'आदरपूर्वक अनुरोध करने के लिए ''Please'' से शुरुआत करते हैं।');
INSERT INTO public.quiz_questions (lesson_id, question_type, prompt_en, prompt_mr, prompt_hi, options, correct_answer, explanation_mr, explanation_hi)
VALUES ('les_04', 'multiple_choice', 'What should you say if you accidentally bump into someone?', 'चुकून कोणाला धक्का लागल्यास काय म्हणावे?', 'गलती से किसी से टकरा जाने पर क्या कहना चाहिए?', '["I am sorry","Thank you","Good night","Welcome"]'::jsonb, 'I am sorry', 'आपल्याकडून चूक घडल्यास ''I am sorry'' (माफ करा) म्हणावे.', 'भूल होने पर ''I am sorry'' (माफ़ कीजिए) कहते हैं।');
INSERT INTO public.quiz_questions (lesson_id, question_type, prompt_en, prompt_mr, prompt_hi, options, correct_answer, explanation_mr, explanation_hi)
VALUES ('les_05', 'word_order', 'Arrange the words: [up / wake / I / at / six]', 'वाक्य तयार करा: [मी सहा वाजता उठतो]', 'वाक्य बनाएँ: [मैं छह बजे उठता हूँ]', '["I","wake","up","at","six"]'::jsonb, 'I wake up at six', 'इंग्रजीत कर्ता (I) + क्रियापद (wake up) + वेळ (at six) असा क्रम असतो.', 'अंग्रेजी में कर्ता (I) + क्रिया (wake up) + समय (at six) आता है।');
INSERT INTO public.quiz_questions (lesson_id, question_type, prompt_en, prompt_mr, prompt_hi, options, correct_answer, explanation_mr, explanation_hi)
VALUES ('les_06', 'multiple_choice', 'What does ''Less sugar'' mean?', '''Less sugar'' चा अर्थ काय?', '''Less sugar'' का क्या मतलब है?', '["कमी साखर","जास्त साखर","साखर नाही","खूप गोड"]'::jsonb, 'कमी साखर', '''Less'' म्हणजे कमी, ''Sugar'' म्हणजे साखर.', '''Less'' का अर्थ कम, ''Sugar'' का अर्थ चीनी है।');
INSERT INTO public.quiz_questions (lesson_id, question_type, prompt_en, prompt_mr, prompt_hi, options, correct_answer, explanation_mr, explanation_hi)
VALUES ('les_07', 'multiple_choice', 'How do you ask the time in English?', 'वेळ विचारण्यासाठी कोणता प्रश्न योग्य आहे?', 'समय पूछने के लिए कौन सा सवाल सही है?', '["What is the time now?","Where is clock?","Who is time?","Time is why?"]'::jsonb, 'What is the time now?', '''What is the time now?'' म्हणजे ''आता किती वाजले आहेत?''.', '''What is the time now?'' का अर्थ है ''अभी क्या समय हुआ है?''।');
INSERT INTO public.quiz_questions (lesson_id, question_type, prompt_en, prompt_mr, prompt_hi, options, correct_answer, explanation_mr, explanation_hi)
VALUES ('les_08', 'fill_blank', 'She is my _____ (आई).', 'रिकामी जागा भरा: She is my _____', 'खाली जगह भरें: She is my _____', '["mother","brother","father","son"]'::jsonb, 'mother', 'आईला इंग्रजीत ''Mother'' म्हणतात.', 'माँ को अंग्रेजी में ''Mother'' कहते हैं।');
INSERT INTO public.quiz_questions (lesson_id, question_type, prompt_en, prompt_mr, prompt_hi, options, correct_answer, explanation_mr, explanation_hi)
VALUES ('les_09', 'multiple_choice', 'What is the English word for ''कांदा''?', '''कांदा'' साठी इंग्रजी शब्द कोणता?', '''प्याज'' के लिए अंग्रेजी शब्द क्या है?', '["Onion","Potato","Tomato","Chili"]'::jsonb, 'Onion', 'कांद्याला इंग्रजीत ''Onion'' म्हणतात.', 'प्याज को अंग्रेजी में ''Onion'' कहते हैं।');
INSERT INTO public.quiz_questions (lesson_id, question_type, prompt_en, prompt_mr, prompt_hi, options, correct_answer, explanation_mr, explanation_hi)
VALUES ('les_10', 'word_order', 'Arrange the words: [How / is / this / much / shirt?]', 'योग्य क्रमाने लावा: या शर्टची किंमत किती?', 'सही क्रम में लगाएँ: यह कमीज़ कितने की है?', '["How","much","is","this","shirt?"]'::jsonb, 'How much is this shirt?', 'किंमत विचारण्यासाठी ''How much is this shirt?'' अशी रचना होते.', 'दाम पूछने का सही क्रम ''How much is this shirt?'' है।');
INSERT INTO public.quiz_questions (lesson_id, question_type, prompt_en, prompt_mr, prompt_hi, options, correct_answer, explanation_mr, explanation_hi)
VALUES ('les_10', 'multiple_choice', 'What does ''Expensive'' mean?', '''Expensive'' या शब्दाचा अर्थ काय?', '''Expensive'' शब्द का क्या अर्थ है?', '["महाग","स्वस्त","मोठे","सुंदर"]'::jsonb, 'महाग', '''Expensive'' म्हणजे महाग, आणि ''Cheap'' म्हणजे स्वस्त.', '''Expensive'' का अर्थ महँगा होता है।');
INSERT INTO public.quiz_questions (lesson_id, question_type, prompt_en, prompt_mr, prompt_hi, options, correct_answer, explanation_mr, explanation_hi)
VALUES ('les_12', 'fill_blank', 'Do you _____ Google Pay?', 'गुगल पे चालेल का?', 'गूगल पे स्वीकार करते हैं क्या?', '["accept","give","take off","scan off"]'::jsonb, 'accept', 'पेमेंट स्वीकारतात का विचारताना ''Do you accept...'' म्हणतात.', 'दुकानदार से पूछने के लिए ''Do you accept Google Pay?'' सही है।');
INSERT INTO public.quiz_questions (lesson_id, question_type, prompt_en, prompt_mr, prompt_hi, options, correct_answer, explanation_mr, explanation_hi)
VALUES ('les_13', 'multiple_choice', 'How to say ''कृपया इथेच रिक्षा थांबवा'' in English?', '''कृपया इथेच रिक्षा थांबवा'' हे इंग्रजीत कसे सांगाल?', '''कृपया ऑटो यहीं रोक दीजिए'' अंग्रेजी में कैसे कहेंगे?', '["Please stop here","Go fast here","Where is auto","Auto bye bye"]'::jsonb, 'Please stop here', '''Please stop here'' म्हणजे कृपया इथेच गाडी थांबवा.', '''Please stop here'' का मतलब है कृपया यहाँ रोकिए।');
INSERT INTO public.quiz_questions (lesson_id, question_type, prompt_en, prompt_mr, prompt_hi, options, correct_answer, explanation_mr, explanation_hi)
VALUES ('les_14', 'multiple_choice', 'Which word means ''डावीकडे''?', '''डावीकडे'' साठी कोणता शब्द आहे?', '''बाएं'' के लिए कौन सा शब्द है?', '["Left","Right","Straight","Far"]'::jsonb, 'Left', 'Left म्हणजे डावीकडे आणि Right म्हणजे उजवीकडे.', 'Left का अर्थ बायाँ और Right का अर्थ दायाँ है।');
INSERT INTO public.quiz_questions (lesson_id, question_type, prompt_en, prompt_mr, prompt_hi, options, correct_answer, explanation_mr, explanation_hi)
VALUES ('les_14', 'multiple_choice', 'Which word means ''सरळ'' in directions?', 'रस्ता सांगताना ''सरळ'' साठी कोणता शब्द वापरतात?', 'रास्ता बताते समय ''सीधा'' के लिए क्या बोलते हैं?', '["Straight","Turn","Stop","Back"]'::jsonb, 'Straight', '''Straight'' म्हणजे न वळता सरळ पुढे जाणे.', '''Straight'' का अर्थ सीधा होता है।');
INSERT INTO public.quiz_questions (lesson_id, question_type, prompt_en, prompt_mr, prompt_hi, options, correct_answer, explanation_mr, explanation_hi)
VALUES ('les_17', 'fill_blank', 'I have _____ the task, Sir.', 'सर, मी काम पूर्ण केले आहे.', 'सर, मैंने काम पूरा कर लिया है।', '["completed","complete","completing","completes"]'::jsonb, 'completed', '''Have'' नंतर क्रियापदाचे तिसरे रूप (completed) येते.', '''Have'' के बाद भूतकालिक रूप (completed) आता है।');
INSERT INTO public.quiz_questions (lesson_id, question_type, prompt_en, prompt_mr, prompt_hi, options, correct_answer, explanation_mr, explanation_hi)
VALUES ('les_21', 'multiple_choice', 'What is ''डोकेदुखी'' called in English?', '''डोकेदुखी'' ला इंग्रजीत काय म्हणतात?', '''सिरदर्द'' को अंग्रेजी में क्या कहते हैं?', '["Headache","Fever","Cough","Cold"]'::jsonb, 'Headache', 'Head (डोके) + Ache (दुखणे) = Headache (डोकेदुखी).', 'Headache का अर्थ सिरदर्द होता है।');
INSERT INTO public.quiz_questions (lesson_id, question_type, prompt_en, prompt_mr, prompt_hi, options, correct_answer, explanation_mr, explanation_hi)
VALUES ('les_21', 'multiple_choice', 'When doctor says ''Take this after food'', when should you take the medicine?', 'डॉक्टरांनी ''Take this after food'' म्हटल्यास औषध कधी घ्यावे?', '''Take this after food'' का अर्थ दवा कब लेनी है?', '["जेवणानंतर / खाने के बाद","जेवणापूर्वी / खाने से पहले","सकाळी उठल्यावर / सुबह उठते ही","कधीही नाही / कभी नहीं"]'::jsonb, 'जेवणानंतर / खाने के बाद', '''After food'' म्हणजे जेवल्यानंतर, ''Before food'' म्हणजे जेवणापूर्वी.', '''After food'' का अर्थ भोजन के बाद होता है।');
INSERT INTO public.quiz_questions (lesson_id, question_type, prompt_en, prompt_mr, prompt_hi, options, correct_answer, explanation_mr, explanation_hi)
VALUES ('les_22', 'word_order', 'Arrange the words: [an / Call / ambulance / please!]', 'आपत्कालीन वाक्य तयार करा: [कृपया ॲम्ब्युलन्स बोलवा!]', 'आपातकालीन वाक्य बनाएँ: [कृपया एम्बुलेंस बुलाइए!]', '["Call","an","ambulance","please!"]'::jsonb, 'Call an ambulance please!', 'संकटकाळात तत्काळ ''Call an ambulance, please!'' म्हटले जाते.', 'आपातकाल में तुरंत ''Call an ambulance please!'' कहा जाता है।');

-- --- 7. ACHIEVEMENTS ---
INSERT INTO public.achievements (id, code, title_en, title_mr, title_hi, description_en, description_mr, description_hi, icon, badge_color, xp_reward)
VALUES ('ach_01', 'first_step', 'First Step', 'पहिले पाऊल', 'पहला कदम', 'Complete your very first English lesson.', 'आपला पहिला इंग्रजी धडा यशस्वीपणे पूर्ण केला.', 'अपना पहला अंग्रेजी पाठ पूरा किया।', 'Footprints', 'emerald', 50)
ON CONFLICT (code) DO UPDATE SET title_en = EXCLUDED.title_en;
INSERT INTO public.achievements (id, code, title_en, title_mr, title_hi, description_en, description_mr, description_hi, icon, badge_color, xp_reward)
VALUES ('ach_02', 'streak_3', '3-Day Warrior', '३ दिवसांचे सातत्य', '३ दिन का संकल्प', 'Practice English for 3 consecutive days.', 'सलग ३ दिवस अभ्यास करून सवय सुरू केली.', 'लगातार ३ दिन तक अभ्यास किया।', 'Flame', 'amber', 50)
ON CONFLICT (code) DO UPDATE SET title_en = EXCLUDED.title_en;
INSERT INTO public.achievements (id, code, title_en, title_mr, title_hi, description_en, description_mr, description_hi, icon, badge_color, xp_reward)
VALUES ('ach_03', 'streak_7', '7-Day Champion', '७ दिवसांचा चॅम्पियन', '७ दिन का चैंपियन', 'Achieve a full week of daily learning without missing.', 'एकही दिवस न चुकविता पूर्ण आठवडा इंग्रजी शिकलात.', 'पूरा एक सप्ताह बिना नागा किए अंग्रेजी सीखी।', 'Trophy', 'amber', 100)
ON CONFLICT (code) DO UPDATE SET title_en = EXCLUDED.title_en;
INSERT INTO public.achievements (id, code, title_en, title_mr, title_hi, description_en, description_mr, description_hi, icon, badge_color, xp_reward)
VALUES ('ach_04', 'vocab_25', 'Word Collector', 'शब्द संग्राहक (२५ शब्द)', 'शब्द संग्रहक (२५ शब्द)', 'Learn and practice 25 unique English words.', '२५ नवीन इंग्रजी शब्द आत्मसात केले.', '२५ नए अंग्रेजी शब्द सीखे।', 'BookOpen', 'sky', 60)
ON CONFLICT (code) DO UPDATE SET title_en = EXCLUDED.title_en;
INSERT INTO public.achievements (id, code, title_en, title_mr, title_hi, description_en, description_mr, description_hi, icon, badge_color, xp_reward)
VALUES ('ach_05', 'sentence_builder', 'Sentence Architect', 'वाक्य निर्माता', 'वाक्य निर्माता', 'Successfully construct 10 full sentences in Sentence Builder.', 'सेंटेन्स बिल्डरमध्ये १० अचूक वाक्ये तयार केली.', 'सेंटेंस बिल्डर में १० सही वाक्य बनाए।', 'Blocks', 'purple', 75)
ON CONFLICT (code) DO UPDATE SET title_en = EXCLUDED.title_en;
INSERT INTO public.achievements (id, code, title_en, title_mr, title_hi, description_en, description_mr, description_hi, icon, badge_color, xp_reward)
VALUES ('ach_06', 'ai_friend', 'Saathi''s Friend', 'साथीचा मित्र', 'साथी का मित्र', 'Complete your first live conversational roleplay with AI Saathi.', 'एआय साथीसोबत पहिले संभाषण यशस्वीपणे पूर्ण केले.', 'एआई साथी के साथ पहली बातचीत पूरी की।', 'MessageCircle', 'rose', 80)
ON CONFLICT (code) DO UPDATE SET title_en = EXCLUDED.title_en;
INSERT INTO public.achievements (id, code, title_en, title_mr, title_hi, description_en, description_mr, description_hi, icon, badge_color, xp_reward)
VALUES ('ach_07', 'perfect_quiz', 'Sharpshooter', 'अचूक उत्तरे (१००% स्कोअर)', 'शत-प्रतिशत सही', 'Score 100% on any lesson quiz on the first try.', 'कोणत्याही क्विझमध्ये पहिल्याच प्रयत्नात १००% गुण मिळवले.', 'किसी भी क्विज़ में पहली बार में १००% अंक प्राप्त किए।', 'Target', 'emerald', 70)
ON CONFLICT (code) DO UPDATE SET title_en = EXCLUDED.title_en;
INSERT INTO public.achievements (id, code, title_en, title_mr, title_hi, description_en, description_mr, description_hi, icon, badge_color, xp_reward)
VALUES ('ach_08', 'voice_master', 'Voice Speaker', 'बोलण्याचा सराव', 'आवाज़ का जादू', 'Practice pronunciation with microphone 5 times.', 'माईक वापरून ५ वेळा इंग्रजी बोलण्याचा सराव केला.', 'माइक का उपयोग करके ५ बार बोलने का अभ्यास किया।', 'Mic', 'sky', 65)
ON CONFLICT (code) DO UPDATE SET title_en = EXCLUDED.title_en;
INSERT INTO public.achievements (id, code, title_en, title_mr, title_hi, description_en, description_mr, description_hi, icon, badge_color, xp_reward)
VALUES ('ach_09', 'grammar_guru', 'Grammar Explorer', 'व्याकरण तज्ज्ञ', 'व्याकरण खोजी', 'Read and understand 5 bite-sized grammar concept cards.', '५ व्याकरण संकल्पना समजून घेतल्या.', '५ व्याकरण के नियमों को समझा।', 'GraduationCap', 'purple', 80)
ON CONFLICT (code) DO UPDATE SET title_en = EXCLUDED.title_en;
INSERT INTO public.achievements (id, code, title_en, title_mr, title_hi, description_en, description_mr, description_hi, icon, badge_color, xp_reward)
VALUES ('ach_10', 'century_xp', '500 XP Milestone', '५०० गुणांचा टप्पा', '५०० अंकों का मील का पत्थर', 'Accumulate 500 total XP points.', 'अभ्यास करून एकूण ५०० XP गुण जमा केले.', 'कुल ५०० XP अंक अर्जित किए।', 'Sparkles', 'amber', 120)
ON CONFLICT (code) DO UPDATE SET title_en = EXCLUDED.title_en;

-- --- 8. DAILY MISSIONS ---
INSERT INTO public.daily_missions (id, title_en, title_mr, title_hi, target_type, target_count, xp_reward)
VALUES ('mis_01', 'Complete 1 Lesson Today', 'आज १ धडा पूर्ण करा', 'आज १ पाठ पूरा करें', 'complete_lesson', 1, 15)
ON CONFLICT (id) DO UPDATE SET title_en = EXCLUDED.title_en;
INSERT INTO public.daily_missions (id, title_en, title_mr, title_hi, target_type, target_count, xp_reward)
VALUES ('mis_02', 'Review 5 Vocabulary Flashcards', '५ शब्दांचा रिव्हिजन करा', '५ शब्दों का अभ्यास करें', 'review_cards', 5, 15)
ON CONFLICT (id) DO UPDATE SET title_en = EXCLUDED.title_en;
INSERT INTO public.daily_missions (id, title_en, title_mr, title_hi, target_type, target_count, xp_reward)
VALUES ('mis_03', 'Chat with Saathi Tutor (1 message)', 'साथी शिक्षकासोबत इंग्रजीत बोला', 'साथी शिक्षक से अंग्रेजी में बात करें', 'ai_chat', 1, 20)
ON CONFLICT (id) DO UPDATE SET title_en = EXCLUDED.title_en;
INSERT INTO public.daily_missions (id, title_en, title_mr, title_hi, target_type, target_count, xp_reward)
VALUES ('mis_04', 'Build 3 Sentences in Builder', '३ वाक्ये स्वतः तयार करा', '३ वाक्य खुद बनाएँ', 'build_sentences', 3, 20)
ON CONFLICT (id) DO UPDATE SET title_en = EXCLUDED.title_en;
