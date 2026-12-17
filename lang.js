/* lang.js - Arabic / English switch for all pages.
   To translate more text, add a line to AR: 'English text': 'Arabic text' */
(function () {
  var AR = {
    'Home':'الرئيسية','Latest News':'آخر الأخبار','Tech Corner':'ركن التقنية','Events and Achievements':'الفعاليات والإنجازات','Get in Touch':'تواصل معنا',
    'SINAI UNIVERSITY · ARISH':'جامعة سيناء · العريش','Sinai University – Faculty of Information Technology, Arish.':'جامعة سيناء – كلية تكنولوجيا المعلومات، العريش.',
    'Got a question or an issue?':'لديك سؤال أو مشكلة؟',"Ask us anything — we're here to help.":'اسألنا عن أي شيء، نحن هنا للمساعدة.',
    'Have an idea or a tip?':'لديك فكرة أو نصيحة؟','Share it with the faculty — Doctors & Students.':'شاركها مع الكلية: دكاترة وطلابًا.',
    'Quick Links':'روابط سريعة','Built by':'تصميم وتطوير','Nour Mahdi':'نور مهدي','Rawan Nasser':'روان ناصر','Huda Elhadidi':'هدى الحديدي','Hana Magdy':'هنا مجدي',
    '© 2026 IT Stack · Sinai University':'© 2026 IT Stack · جامعة سيناء','Made with':'صُنع بـ','love':'حب','by the IT Stack team':'بواسطة فريق IT Stack',
    'Newsroom':'المركز الإخباري','Announcements and updates from our faculty and Sinai University.':'إعلانات ومستجدات كليتنا وجامعة سيناء.','Search for news':'ابحث في الأخبار',
    'No news matches your search. Try another word.':'لا توجد أخبار مطابقة لبحثك. جرّب كلمة أخرى.',
    'Exams':'الامتحانات','Events':'فعاليات','Competitions':'مسابقات','Opportunities':'فرص','Registration':'التسجيل','Announcement':'إعلان',
    'Final Exam Schedule, Fall 2026':'جدول الامتحانات النهائية، خريف 2026',
    'The Final exam schedule for the Faculty of Information Technology is out. Exams run from 2 to 17 January 2027.':'صدر جدول الامتحانات النهائية لكلية تكنولوجيا المعلومات. الامتحانات من 2 إلى 17 يناير 2027.',
    'ACM Sinai Student Chapter Orientation':'اللقاء التعريفي لفرع ACM الطلابي بسيناء',
    'The ACM Orientation is on the ground floor of the Faculty of Engineering building. On track. Onward. Together.':'لقاء ACM التعريفي بالدور الأرضي بمبنى كلية الهندسة. على الطريق، إلى الأمام، معًا.',
    'ICPC Sinai Community: Third Contest':'مجتمع ICPC بسيناء: المسابقة الثالثة','ICPC Sinai Community: Second Contest':'مجتمع ICPC بسيناء: المسابقة الثانية','ICPC Sinai Community: First Contest':'مجتمع ICPC بسيناء: المسابقة الأولى',
    'Think, try, submit! Join our third contest on Monday 30 Nov, 6:00 PM, in F004 Hall. Solve problems and show your skills.':'فكّر، جرّب، أرسل! انضم لمسابقتنا الثالثة الإثنين 30 نوفمبر، 6 مساءً، قاعة F004. حل المسائل وأظهر مهاراتك.',
    'Think, try, submit! Join our second contest on Sunday 22 Nov, 6:00 PM, in F004 Hall. Solve problems and show your skills.':'فكّر، جرّب، أرسل! انضم لمسابقتنا الثانية الأحد 22 نوفمبر، 6 مساءً، قاعة F004. حل المسائل وأظهر مهاراتك.',
    'Think, try, submit! Join our first contest on Sunday 1 Nov, 6:00 PM, in F004 Hall. Solve problems and show your skills.':'فكّر، جرّب، أرسل! انضم لمسابقتنا الأولى الأحد 1 نوفمبر، 6 مساءً، قاعة F004. حل المسائل وأظهر مهاراتك.',
    'Mid-Term Exam Schedule, Fall 2026':'جدول امتحانات منتصف الفصل، خريف 2026',
    'The Mid-Term exam schedule for the Faculty of Information Technology is out. Exams run from 7 to 17 November 2026.':'صدر جدول امتحانات منتصف الفصل لكلية تكنولوجيا المعلومات. الامتحانات من 7 إلى 17 نوفمبر 2026.',
    'ICPC Orientation Session':'الجلسة التعريفية لـ ICPC',
    'Learn what problem solving and ICPC are, and how to build a team. Monday 12 Oct, 4:00 PM, Seminar Hall. Priority for Batch 260.':'تعرّف على حل المسائل وICPC وكيفية تكوين فريق. الإثنين 12 أكتوبر، 4 مساءً، قاعة السيمنار. الأولوية لدفعة 260.',
    'Bassma Family Orientation Day':'اليوم التعريفي لأسرة بسمة',
    'Bassma Family welcomes IT students to a lively orientation day on 10 October in Building F. Get to know the family and join the journey.':'ترحب أسرة بسمة بطلاب الكلية في يوم تعريفي يوم 10 أكتوبر بمبنى F. تعرّف على الأسرة وانضم إلى الرحلة.',
    'Innovegypt Comes to Arish':'برنامج Innovegypt في العريش',
    'Join the Innovegypt program at Sinai University: on campus 7-8 October, online 10-12 October. Apply by 4 October.':'انضم لبرنامج Innovegypt بجامعة سيناء: حضوريًا 7-8 أكتوبر، وعبر الإنترنت 10-12 أكتوبر. قدّم قبل 4 أكتوبر.',
    'Are You Ready for Orientation Days?':'هل أنت مستعد لأيام التعارف؟',
    'Welcome, Legacy Keepers! Our faculty orientation days are on September 16-17. Check the schedule and be ready.':'أهلًا بحماة الإرث! أيام التعارف بالكلية 16 و17 سبتمبر. راجع الجدول واستعد.',
    'Online Registration Starts Tomorrow':'التسجيل الإلكتروني يبدأ غدًا',
    'Online registration runs from 9 to 17 September 2026. Find the registration link and a step-by-step video guide.':'التسجيل الإلكتروني من 9 إلى 17 سبتمبر 2026. ستجد رابط التسجيل وفيديو يشرح الخطوات.',
    'Academic Calendar for Fall 2026':'التقويم الأكاديمي لخريف 2026',
    'The university has published the academic calendar for the Fall 2026 semester, including key dates for the term.':'نشرت الجامعة التقويم الأكاديمي لفصل خريف 2026 متضمنًا المواعيد المهمة.',
    'Write Your Stack':'اكتب مقالك','Latest Articles':'أحدث المقالات','Have something to teach? Share your article with the whole faculty.':'لديك ما تعلّمه للآخرين؟ شارك مقالك مع الكلية كلها.',
    'Articles must be between 1000 and 3000 words':'طول المقال من 1000 إلى 3000 كلمة','Open to students, teachers and teaching assistants':'متاح للطلاب والأساتذة والمعيدين','Your article is reviewed first, then published':'يُراجع مقالك أولًا ثم يُنشر','We will contact you by email':'سنتواصل معك بالبريد الإلكتروني',
    'Name':'الاسم','Email':'البريد الإلكتروني','Phone number':'رقم الهاتف','(Optional)':'(اختياري)','I am a':'أنا','Select':'اختر','Student':'طالب','Doctor':'دكتور','Teaching Assistant':'معيد','Batch':'الدفعة','e.g. 260':'مثال: 260',
    'Article type':'نوع المقال','Select type':'اختر النوع','Career':'المسار المهني','Programming':'البرمجة','AI':'الذكاء الاصطناعي','Tips':'نصائح','Other':'أخرى',
    'Your article':'مقالك','Write your article here...':'اكتب مقالك هنا...','Attachments':'المرفقات','Remove':'إزالة','Submit Article':'إرسال المقال',
    'Thank you!':'شكرًا لك!','Your article was received. It will be reviewed first, then published, and we will contact you soon.':'استلمنا مقالك. ستتم مراجعته ثم نشره وسنتواصل معك قريبًا.',
    'Not sent yet':'لم يُرسل بعد','This form is not connected to a server yet, so your article and attachments were not sent.':'النموذج غير متصل بخادم بعد، لذلك لم يُرسل مقالك ولا مرفقاتك.',
    'Your article must be between 1000 and 3000 words.':'يجب أن يكون المقال من 1000 إلى 3000 كلمة.'
  };
  Object.assign(AR, {"Welcome to IT Stack": "أهلًا بكم في IT Stack", "News, exam schedules, events and student articles of the Faculty of Information Technology, all in one place.": "الأخبار وجداول الامتحانات والفعاليات ومقالات طلاب كلية تكنولوجيا المعلومات في مكان واحد.", "Watch the video": "شاهد الفيديو", "Go to the news →": "اذهب إلى الخبر ←", "About Us": "من نحن", "Dean's Message": "كلمة العميد", "Our Staff": "هيئة التدريس", "Our departments": "أقسامنا", "About IT Stack": "عن IT Stack", "IT Stack is the student website of the Faculty of Information Technology at Sinai University, Arish. It brings the faculty's news, exam schedules, events, achievements and student articles together in one place, so you never miss anything.": "IT Stack هو الموقع الطلابي لكلية تكنولوجيا المعلومات بجامعة سيناء بالعريش، يجمع أخبار الكلية وجداول الامتحانات والفعاليات والإنجازات ومقالات الطلاب في مكان واحد حتى لا يفوتك شيء.", "It was designed and built by our team of four students: Nour Mahdi, Rawan Nasser, Huda El Hadidi and Hana Magdy, using HTML, CSS and JavaScript.": "صممه وبناه فريقنا المكون من أربع طالبات: نور مهدي وروان ناصر وهدى الحديدي وهنا مجدي، باستخدام HTML وCSS وJavaScript.", "About the Faculty": "عن الكلية", "The Faculty of Information Technology and Computer Science is based in Building F, with modern computer labs, high-speed internet and comfortable lecture halls. It prepares students for the local and global job market, and supports their projects, contests and hackathons.": "تقع كلية تكنولوجيا المعلومات وعلوم الحاسب في مبنى F، وبها معامل حديثة وإنترنت سريع وقاعات مريحة. تعد الطلاب لسوق العمل المحلي والعالمي وتدعم مشروعاتهم ومسابقاتهم.", "I am very pleased to welcome you to the Faculty of Information Technology and Computer Science at Sinai University. We are committed to a stimulating learning environment, with accredited programs, modern labs and strong industry partnerships.": "يسعدني أن أرحب بكم في كلية تكنولوجيا المعلومات وعلوم الحاسب بجامعة سيناء. نلتزم ببيئة تعليمية محفزة ببرامج معتمدة ومعامل حديثة وشراكات قوية مع سوق العمل.", "Education is about inspiring innovation and critical thinking. Together, we can build a brighter digital future.": "التعليم هو إلهام الابتكار والتفكير النقدي. معًا نبني مستقبلًا رقميًا أكثر إشراقًا.", "Prof. Dr. Ahmed Sharaf Eldin Ahmed": "أ.د. أحمد شرف الدين أحمد", "Dean of the Faculty": "عميد الكلية", "Meet Our Faculty Staff": "تعرّف على أعضاء هيئة التدريس", "Get to know the experts and professors behind our academic excellence.": "تعرّف على الخبراء والأساتذة وراء تميزنا الأكاديمي.", "View Staff Members →": "عرض أعضاء الهيئة ←", "Vision": "الرؤية", "FIT vision is to be a leader in computing education and research and to provide distinct community services.": "أن تكون الكلية رائدة في تعليم الحوسبة والبحث العلمي وأن تقدم خدمات مجتمعية متميزة.", "Mission": "الرسالة", "To prepare outstanding graduates capable of competing in the local and regional labor market in the fields of IT and scientific research.": "إعداد خريجين متميزين قادرين على المنافسة في سوق العمل المحلي والإقليمي في مجالات تكنولوجيا المعلومات والبحث العلمي.", "Goals": "الأهداف", "Providing students with state-of-the-art learning environments and building career opportunities in programming and web design.": "توفير بيئة تعلم حديثة للطلاب وبناء فرص مهنية في البرمجة وتصميم الويب.", "Our Departments": "أقسامنا", "Explore the academic programs we offer.": "استكشف البرامج الأكاديمية التي نقدمها.", "Computer Science": "علوم الحاسب", "Focuses on algorithms, programming, and the theoretical foundations of computing.": "يركز على الخوارزميات والبرمجة والأسس النظرية للحوسبة.", "Information Systems": "نظم المعلومات", "Bridges business and technology, focusing on data management and enterprise systems.": "يربط بين الأعمال والتكنولوجيا مع التركيز على إدارة البيانات ونظم المؤسسات.", "Information Technology": "تكنولوجيا المعلومات", "Focuses on the practical application of technology, networking, and IT infrastructure.": "يركز على التطبيق العملي للتكنولوجيا والشبكات والبنية التحتية.", "Faculty of IT Building": "مبنى كلية تكنولوجيا المعلومات", "Help Center": "مركز المساعدة", "Have a question or facing a problem? You may find the answer here! Explore our FAQs or send us a message, and we'll be happy to help.": "لديك سؤال أو تواجه مشكلة؟ قد تجد الإجابة هنا! تصفح الأسئلة الشائعة أو أرسل لنا رسالة ويسعدنا مساعدتك.", "Send us a message": "أرسل لنا رسالة", "Browse FAQs": "تصفح الأسئلة", "Frequently Asked Questions": "الأسئلة الشائعة", "Find quick answers to the most common questions.": "إجابات سريعة لأكثر الأسئلة تكرارًا.", "Admission & Registration": "القبول والتسجيل", "How can I apply to the Faculty of Information Technology?": "كيف أتقدم لكلية تكنولوجيا المعلومات؟", "You can apply online through the": "يمكنك التقديم إلكترونيًا من خلال", "Sinai University admission page": "صفحة القبول بجامعة سيناء", ", or in person at the Administrative Building on campus. You will also need to book the English Placement Test on the university website, or upload a TOEFL, IELTS or TOEIC certificate instead.": "، أو حضوريًا في المبنى الإداري. ستحتاج أيضًا إلى حجز اختبار تحديد مستوى الإنجليزية من موقع الجامعة، أو رفع شهادة TOEFL أو IELTS أو TOEIC بدلًا منه.", "What documents are required for admission?": "ما الأوراق المطلوبة للقبول؟", "Egyptian students with Thanaweya Amma or Azhar certificates need the original high school certificate or the original transcript. The full, up-to-date list for each certificate type is on the university's": "يحتاج الطلاب المصريون الحاصلون على الثانوية العامة أو الأزهرية إلى أصل الشهادة أو بيان الدرجات. القائمة الكاملة المحدثة لكل شهادة في", "Required Documents page": "صفحة الأوراق المطلوبة", "What are the minimum admission scores for each department?": "ما الحد الأدنى للقبول في كل قسم؟", "Minimum scores change every year and are announced in the official admission flyer. See the": "يتغير الحد الأدنى كل عام ويُعلن في نشرة القبول الرسمية. راجع", "Arish Campus flyer 2026/27": "نشرة فرع العريش 2026/27", ", or call the university hotline at": "، أو اتصل بالخط الساخن للجامعة", "Can students transfer from another university or faculty?": "هل يمكن التحويل من جامعة أو كلية أخرى؟", "Yes. Transfer requests are handled by the Admissions Office, which reviews your previous courses to see which ones can be credited. Contact the office on campus or call": "نعم. يتولى مكتب القبول طلبات التحويل ويراجع مقرراتك السابقة لتحديد ما يمكن احتسابه. تواصل مع المكتب بالجامعة أو اتصل على", "to start your request.": "لبدء طلبك.", "Until which academic year can students transfer?": "حتى أي سنة دراسية يمكن التحويل؟", "This depends on how many of your completed courses can be credited toward the IT program. The Admissions Office will confirm the year you can join after reviewing your transcript.": "يعتمد ذلك على عدد المقررات التي يمكن احتسابها. يؤكد مكتب القبول السنة التي تلتحق بها بعد مراجعة بيان درجاتك.", "Academic Life": "الحياة الأكاديمية", "How can I check my lecture schedule?": "كيف أعرف جدول محاضراتي؟", "The faculty publishes lecture and lab schedules at the start of each semester on the student portal and the faculty notice boards. Your academic advisor can also help if you have a clash.": "تنشر الكلية جداول المحاضرات والمعامل بداية كل فصل على بوابة الطالب ولوحات الإعلانات. ويمكن لمرشدك الأكاديمي المساعدة عند التعارض.", "What are the attendance requirements?": "ما متطلبات الحضور؟", "Students are expected to attend at least 75% of the lectures and labs of every course. Attendance is recorded in each session.": "يجب حضور 75% على الأقل من محاضرات ومعامل كل مقرر، ويُسجل الحضور في كل مرة.", "What happens if I exceed the allowed number of absences?": "ماذا يحدث إذا تجاوزت الغياب المسموح؟", "A student who goes over the absence limit receives a warning and may be barred from sitting the final exam of that course. If you were absent for a medical or emergency reason, submit your excuse to student affairs as soon as possible.": "يتلقى الطالب إنذارًا وقد يُحرم من دخول الامتحان النهائي للمقرر. إذا كان الغياب لسبب طبي أو طارئ فقدّم عذرك لشؤون الطلاب في أسرع وقت.", "Where can I check my exam results?": "أين أجد نتائج امتحاناتي؟", "Results are published on the student portal after they are approved at the end of each exam period. For any issue with your grades, contact student affairs.": "تُنشر النتائج على بوابة الطالب بعد اعتمادها. لأي مشكلة في الدرجات تواصل مع شؤون الطلاب.", "Student Activities": "الأنشطة الطلابية", "How can I join a student family?": "كيف أنضم إلى أسرة طلابية؟", "Student families open registration at the start of each academic year. Visit the Student Activities office on campus or reach out to the family's members during the activities fair.": "تفتح الأسر التسجيل بداية كل عام دراسي. زر مكتب رعاية الأنشطة أو تواصل مع أعضاء الأسرة في معرض الأنشطة.", "What student families are available at the faculty?": "ما الأسر الطلابية المتاحة؟", "The faculty's student families cover technical, cultural, sports and community activities. The current list is announced each year by the Student Activities office.": "تغطي أسر الكلية الأنشطة التقنية والثقافية والرياضية والمجتمعية، ويعلن مكتب الأنشطة القائمة كل عام.", "How can I know about upcoming activities and trips?": "كيف أعرف بالأنشطة والرحلات القادمة؟", "Check the": "تابع", "page and the": "وصفحة", "page, where every new activity and trip is announced.": "حيث يُعلن عن كل نشاط ورحلة جديدة.", "Campus & Location": "الحرم والموقع", "How can I find the faculty location?": "أين تقع الكلية؟", "The faculty is at the Sinai University Arish Campus in El Masaid, El Arish, North Sinai, on the Mediterranean coast. The university also runs buses for students.": "تقع الكلية بفرع جامعة سيناء بالمساعيد، العريش، شمال سيناء، على ساحل البحر المتوسط. وتوفر الجامعة حافلات للطلاب.", "View on Google Maps": "عرض على خرائط Google", "Is university accommodation available for students?": "هل يتوفر سكن جامعي للطلاب؟", "Yes. The Arish campus dorms are within the Sama El Arish resort and offer more than 250 serviced rooms. Every room has air conditioning and a study corner, and you can choose a single room or share with one or two colleagues. Supervision and security are available 24 hours a day.": "نعم. سكن فرع العريش داخل منتجع سما العريش ويضم أكثر من 250 غرفة مخدومة، بكل منها تكييف وركن للمذاكرة، فردية أو مشتركة مع زميل أو اثنين. الإشراف والأمن متاحان 24 ساعة.", "Rooms are reserved before the academic year begins. For fees and booking, email": "تُحجز الغرف قبل بدء العام الدراسي. للمصروفات والحجز راسل", "View Dorms Information": "معلومات السكن", "Still Have Questions? Contact Us!": "لديك أسئلة أخرى؟ تواصل معنا!", "Couldn't find what you're looking for? Send us your question, suggestion, or complaint. Your feedback matters to us!": "لم تجد ما تبحث عنه؟ أرسل سؤالك أو اقتراحك أو شكواك، فرأيك يهمنا!", "Your name is optional, so you can write anonymously": "الاسم اختياري، فيمكنك المراسلة دون ذكره", "Choose whether it is an inquiry, suggestion, or complaint": "حدد إن كانت استفسارًا أو اقتراحًا أو شكوى", "Attach an image or file if it helps": "أرفق صورة أو ملفًا إن لزم", "University Email": "البريد الجامعي", "Academic Year": "السنة الدراسية", "Select Year": "اختر السنة", "First Year": "السنة الأولى", "Second Year": "السنة الثانية", "Third Year": "السنة الثالثة", "Fourth Year": "السنة الرابعة", "Message Type": "نوع الرسالة", "Select Type": "اختر النوع", "Inquiry": "استفسار", "Suggestion": "اقتراح", "Complaint": "شكوى", "Topic": "الموضوع", "Attachment": "المرفق", "You can attach an image or file if it helps explain your message.": "يمكنك إرفاق صورة أو ملف لتوضيح رسالتك.", "Submit Message": "إرسال الرسالة", "Leave empty to stay anonymous": "اتركه فارغًا لتبقى مجهولًا", "Tell us more about your question or issue...": "اكتب تفاصيل سؤالك أو مشكلتك...", "This form is not connected to a server yet, so your article was not sent.": "النموذج غير متصل بخادم بعد، لذلك لم يُرسل مقالك."});
  Object.assign(AR, {"IT Stack – Sinai University · Arish": "جامعة سيناء · العريش – IT Stack", "Student Blog": "مدونة الطلاب", "Short, useful articles about programming, AI and careers, written by students and teachers of our faculty. Read, learn, and share your own.": "مقالات قصيرة ومفيدة عن البرمجة والذكاء الاصطناعي والمسار المهني، يكتبها طلاب وأساتذة كليتنا. اقرأ وتعلّم وشارك مقالك.", "Read articles": "اقرأ المقالات", "What is ICPC? A beginner's guide": "ما هي مسابقة ICPC؟ دليل المبتدئين", "Learn what ICPC is, how a contest works, how teams move from local rounds to the world finals, and why you do not need to be an expert to start.": "تعرّف على ICPC وكيف تسير المسابقة، وكيف تتأهل الفرق من الجولات المحلية إلى النهائيات العالمية، ولماذا لا تحتاج أن تكون خبيرًا لتبدأ.", "Malak Mahmoud": "ملك محمود", "Batch 240": "دفعة 240", "6 min read": "قراءة 6 دقائق", "Read: What is ICPC? A beginner's guide": "اقرأ: ما هي مسابقة ICPC؟ دليل المبتدئين", "How to prepare for your first programming contest": "كيف تستعد لأول مسابقة برمجة", "A simple step by step plan to get ready for your first contest: what to learn, how to practice, how to work as a team, and what to do on the day.": "خطة بسيطة خطوة بخطوة للاستعداد لأول مسابقة: ماذا تتعلم، وكيف تتدرب، وكيف تعمل ضمن فريق، وماذا تفعل يوم المسابقة.", "Toqa Badr": "تقى بدر", "Batch 230": "دفعة 230", "Read: How to prepare for your first programming contest": "اقرأ: كيف تستعد لأول مسابقة برمجة", "How I built this website with HTML and CSS": "كيف بنيت هذا الموقع باستخدام HTML وCSS", "The story of how our team built the IT Stack website using only HTML and CSS, with the steps we followed and the mistakes we made.": "قصة بناء فريقنا لموقع IT Stack باستخدام HTML وCSS فقط، مع الخطوات التي اتبعناها والأخطاء التي وقعنا فيها.", "IT Stack Team": "فريق IT Stack", "Read: How I built this website with HTML and CSS": "اقرأ: كيف بنيت هذا الموقع باستخدام HTML وCSS", "Learning with AI: how to use it to learn faster, not less": "التعلم بالذكاء الاصطناعي: كيف تتعلم أسرع لا أقل", "Five practical ways to use AI as a study partner for programming, how to ask good questions, and the mistakes you should avoid.": "خمس طرق عملية لاستخدام الذكاء الاصطناعي كشريك في مذاكرة البرمجة، وكيف تسأل أسئلة جيدة، والأخطاء التي يجب تجنبها.", "Mohamed Reda": "محمد رضا", "Batch 250": "دفعة 250", "Read: Learning with AI: how to use it to learn faster, not less": "اقرأ: التعلم بالذكاء الاصطناعي: كيف تتعلم أسرع لا أقل", "From student to junior developer: your first-year roadmap": "من طالب إلى مطور مبتدئ: خارطة طريق عامك الأول", "A simple roadmap with projects, GitHub, CV, internships and interviews that takes you from student to junior developer in one year.": "خارطة طريق بسيطة تشمل المشروعات وGitHub والسيرة الذاتية والتدريب ومقابلات العمل، تنقلك من طالب إلى مطور مبتدئ في عام واحد.", "Ahmed Mohamed Abdulhady": "أحمد محمد عبد الهادي", "Read: From student to junior developer: your first-year roadmap": "اقرأ: من طالب إلى مطور مبتدئ: خارطة طريق عامك الأول", "Student Life": "الحياة الطلابية", "Student families, trips and competitions at the Faculty of Information Technology & Computer Science, Sinai University - Arish Branch.": "الأسر الطلابية والرحلات والمسابقات بكلية تكنولوجيا المعلومات وعلوم الحاسب، جامعة سيناء - فرع العريش.", "Student Families": "الأسر الطلابية", "Student Events": "فعاليات الطلاب", "Three student communities run inside the faculty. Each one has its own track, its own people and its own page.": "ثلاثة تجمعات طلابية داخل الكلية، لكل منها مساره وأعضاؤه وصفحته.", "Students at the Basma student family orientation day at the faculty": "طلاب في اليوم التعريفي لأسرة بصمة بالكلية", "Student Family": "أسرة طلابية", "Basma (بصمة)": "بصمة (Basma)", "Meet the faculty’s student family and see what happens at its orientation days.": "تعرّف على الأسرة الطلابية بالكلية وما يحدث في أيامها التعريفية.", "Sinai University team at the ECPC qualifiers, working at a contest machine": "فريق جامعة سيناء في تصفيات ECPC أثناء العمل على جهاز المسابقة", "ICPC Sinai - Arish Community": "مجتمع ICPC سيناء - العريش", "Meet the students who train in competitive programming and represent the faculty at ECPC.": "تعرّف على الطلاب الذين يتدربون على البرمجة التنافسية ويمثلون الكلية في ECPC.", "Banner for the ACM chapter cloud computing session": "لافتة جلسة الحوسبة السحابية لفرع ACM", "ACM Sinai Student Chapter": "فرع ACM الطلابي بسيناء", "Explore the chapter’s technical tracks, talks and coding competitions.": "استكشف المسارات التقنية للفرع ومحاضراته ومسابقاته البرمجية.", "Events Our Students Took Part In": "فعاليات شارك فيها طلابنا", "Photo from the NASA International Space Apps Challenge": "صورة من تحدي ناسا الدولي لتطبيقات الفضاء", "NASA Space Apps Challenge": "تحدي ناسا لتطبيقات الفضاء", "Three teams from the faculty took part in the NASA International Space Apps Challenge, working on real challenges with NASA's open data.": "شاركت ثلاثة فرق من الكلية في تحدي ناسا الدولي لتطبيقات الفضاء، وعملت على تحديات واقعية ببيانات ناسا المفتوحة.", "Photo from the ECPC qualifiers": "صورة من تصفيات ECPC", "ECPC qualifiers": "تصفيات ECPC", "Four teams competed in the ECPC qualifiers; team 3al_hady Bdnash_L5a finished 17th on the day and qualified for the finals.": "تنافست أربعة فرق في تصفيات ECPC، وحل فريق 3al_hady Bdnash_L5a في المركز السابع عشر يومها وتأهل للنهائيات.", "Photo from the faculty trip to Smart Village": "صورة من رحلة الكلية إلى القرية الذكية", "Trips": "رحلات", "Smart Village trip": "رحلة القرية الذكية", "Third and fourth year students visited ITI and ITIDA in Smart Village.": "زار طلاب الفرقتين الثالثة والرابعة معهد ITI وهيئة ITIDA بالقرية الذكية.", "Photo from the AI and Information Warfare leadership programme in Aqaba, Jordan": "صورة من برنامج قيادات الذكاء الاصطناعي وحرب المعلومات بالعقبة، الأردن", "Programmes": "برامج", "AI and Information Warfare leadership programme, Aqaba, Jordan": "برنامج قيادات الذكاء الاصطناعي وحرب المعلومات، العقبة، الأردن", "Student Ahmed Mohamed Abdelhadi was selected for the fifth training programme for leaders in artificial intelligence and information warfare at Aqaba University of Technology, with participants from 16 Arab countries.": "اختير الطالب أحمد محمد عبد الهادي للبرنامج التدريبي الخامس لقيادات الذكاء الاصطناعي وحرب المعلومات بجامعة العقبة للتكنولوجيا، بمشاركة من 16 دولة عربية.", "Photo from the Innov Egypt innovation and entrepreneurship course": "صورة من دورة Innov Egypt للابتكار وريادة الأعمال", "Innov Egypt": "Innov Egypt", "The faculty closed its Innov Egypt course in innovation and entrepreneurship, run with TIEC at the Ministry of Communications and Information Technology.": "اختتمت الكلية دورة Innov Egypt في الابتكار وريادة الأعمال، بالتعاون مع TIEC بوزارة الاتصالات وتكنولوجيا المعلومات.", "Photo from the international webinar on privacy in the age of generative AI": "صورة من الندوة الدولية عبر الإنترنت عن الخصوصية في عصر الذكاء الاصطناعي التوليدي", "Campus": "الحرم الجامعي", "International webinar on privacy in the age of generative AI": "ندوة دولية عن الخصوصية في عصر الذكاء الاصطناعي التوليدي", "Sinai University hosted an international webinar on privacy challenges in the age of generative AI.": "استضافت جامعة سيناء ندوة دولية عبر الإنترنت عن تحديات الخصوصية في عصر الذكاء الاصطناعي التوليدي.", "Photo from the ACM chapter's introductory cyber security seminar": "صورة من الندوة التعريفية للأمن السيبراني لفرع ACM", "Cyber security seminar": "ندوة الأمن السيبراني", "The ACM chapter's first event: an introduction to cyber security with Sinai graduate Khaled Mohamed Aglan.": "أولى فعاليات فرع ACM: مقدمة في الأمن السيبراني مع خريج سيناء خالد محمد عجلان.", "Sinai University": "جامعة سيناء"});
  Object.assign(AR, {"IT Stack highlights": "أبرز أخبار IT Stack", "Previous slide": "الشريحة السابقة", "Next slide": "الشريحة التالية", "ACM Sinai Student Chapter Orientation poster": "ملصق اللقاء التعريفي لفرع ACM", "ICPC Sinai Community Third Contest poster": "ملصق المسابقة الثالثة لمجتمع ICPC", "ICPC Sinai Community Second Contest poster": "ملصق المسابقة الثانية لمجتمع ICPC", "ICPC Sinai Community First Contest poster": "ملصق المسابقة الأولى لمجتمع ICPC", "ICPC Sinai Community Orientation Session": "الجلسة التعريفية لمجتمع ICPC بسيناء", "Bassma Family Orientation Day poster": "ملصق اليوم التعريفي لأسرة بسمة", "Innovegypt in Arish poster": "ملصق Innovegypt في العريش", "Legacy Keepers": "حماة الإرث", "Academic Calendar Fall 2026": "التقويم الأكاديمي لخريف 2026", "Back to Events and Achievements": "العودة إلى الفعاليات والإنجازات", "ACM chapter website": "موقع فرع ACM", "The Sinai University ACM Student Chapter, founded in 2025, runs technical tracks with a mentor on each one, sessions with people from industry, and competitions. Its first event was an introductory cyber security seminar on 19 December 2025 with Sinai graduate Khaled Mohamed Aglan, and the chapter has run a CTF and its own coding cup since.": "تأسس فرع ACM الطلابي بجامعة سيناء عام 2025، ويقدم مسارات تقنية لكل منها مرشد، ولقاءات مع متخصصين من سوق العمل، ومسابقات. كانت أولى فعالياته ندوة تعريفية بالأمن السيبراني يوم 19 ديسمبر 2025 مع خريج سيناء خالد محمد عجلان، ونظم بعدها مسابقة CTF وكأس البرمجة الخاص به.", "Focus areas": "مجالات الاهتمام", "Problem solving": "حل المسائل", "Web development": "تطوير الويب", "Mobile apps": "تطبيقات الموبايل", "AI and data science": "الذكاء الاصطناعي وعلم البيانات", "Cyber security": "الأمن السيبراني", "UI/UX": "تصميم واجهة وتجربة المستخدم", "Embedded and IoT": "الأنظمة المدمجة وإنترنت الأشياء", "Cloud and DevOps": "الحوسبة السحابية وDevOps", "Cloud computing session": "جلسة الحوسبة السحابية", "Banner for the ACM chapter introduction to cyber security session": "لافتة جلسة مقدمة في الأمن السيبراني", "Introduction to cyber security": "مقدمة في الأمن السيبراني", "Banner for the ACM chapter web development career session": "لافتة جلسة المسار المهني في تطوير الويب", "Web development career session": "جلسة المسار المهني في تطوير الويب", "Website": "الموقع الإلكتروني", "Basma is the faculty's student family. Every year it opens the term with orientation days that introduce the family, its activities and its fields to new students, and it takes in the students who want to join. The family is supported by its educational advisor Eman Ibrahim, club supervisor Islam El-Louly and family rapporteur Mohamed Emad.": "بسمة هي الأسرة الطلابية بالكلية. تفتتح الفصل الدراسي كل عام بأيام تعريفية تقدم الأسرة وأنشطتها ومجالاتها للطلاب الجدد، وتستقبل الراغبين في الانضمام. يدعم الأسرة المشرف التربوي إيمان إبراهيم ومشرف النادي إسلام اللولي ومقرر الأسرة محمد عماد.", "Student orientation": "تعريف الطلاب الجدد", "Member activities": "أنشطة الأعضاء", "Leadership": "القيادة", "Soft skills": "المهارات الشخصية", "Basma orientation day at the faculty": "اليوم التعريفي لأسرة بسمة بالكلية", "Sinai University report": "تقرير جامعة سيناء", "The official competitive programming community at Sinai University, Arish campus, founded in 2023. It trains students in algorithms, data structures and problem solving so they can qualify for and compete in the Egyptian Collegiate Programming Contest (ECPC) and the ICPC. In the 2026 ECPC qualifiers the community sent four teams; one of them, 3al_hady Bdnash_L5a, took 17th place on the day and won a place in the finals.": "المجتمع الرسمي للبرمجة التنافسية بجامعة سيناء فرع العريش، تأسس عام 2023. يدرب الطلاب على الخوارزميات وهياكل البيانات وحل المسائل ليتأهلوا وينافسوا في المسابقة المصرية للبرمجة (ECPC) وICPC. شارك المجتمع في تصفيات ECPC 2026 بأربعة فرق، وحقق أحدها، 3al_hady Bdnash_L5a، المركز السابع عشر يومها وتأهل للنهائيات.", "Algorithms": "الخوارزميات", "Data structures": "هياكل البيانات", "ECPC and ICPC training": "التدريب على ECPC وICPC", "ECPC qualifiers - team at the contest": "تصفيات ECPC - الفريق في المسابقة", "Another Sinai University team at the ECPC qualifiers": "فريق آخر لجامعة سيناء في تصفيات ECPC", "ECPC qualifiers - second team": "تصفيات ECPC - الفريق الثاني", "October 2026": "أكتوبر 2026", "Faculty post": "منشور الكلية", "8-12 September 2024": "8-12 سبتمبر 2024", "14-15 November 2026": "14-15 نوفمبر 2026", "On Sunday 27 April 2025 the faculty took its third and fourth year students to Smart Village in 6th of October City. The day started at the Information Technology Institute (ITI) with a session on the institute, its tracks, cyber security and the mobile development track on iOS and Android. The students then moved to ITIDA, where they heard how the authority supports incubators and start-ups and walked through the Egypt Makes Electronics section. The trip closed with a cultural visit to Al-Hussein Mosque, Khan el-Khalili, Al-Muizz Street and downtown Cairo.": "يوم الأحد 27 أبريل 2025 اصطحبت الكلية طلاب الفرقتين الثالثة والرابعة إلى القرية الذكية بمدينة 6 أكتوبر. بدأ اليوم في معهد تكنولوجيا المعلومات (ITI) بجلسة عن المعهد ومساراته والأمن السيبراني ومسار تطوير تطبيقات iOS وAndroid. ثم انتقل الطلاب إلى هيئة ITIDA وتعرفوا على دعمها للحاضنات والشركات الناشئة وزاروا قسم «مصر تصنع الإلكترونيات». واختتمت الرحلة بجولة ثقافية في مسجد الحسين وخان الخليلي وشارع المعز ووسط القاهرة.", "Date": "التاريخ", "27 April 2025": "27 أبريل 2025", "Where": "المكان", "Smart Village, 6th of October City": "القرية الذكية، مدينة 6 أكتوبر", "Hosts": "الجهات المستضيفة", "ITI and ITIDA": "ITI وITIDA", "Students": "الطلاب", "Third and fourth year": "الفرقتان الثالثة والرابعة", "Photo from the faculty's Smart Village trip, first of three": "الصورة الأولى من رحلة القرية الذكية", "Smart Village trip, April 2025 - photo 1": "رحلة القرية الذكية، أبريل 2025 - صورة 1", "Photo from the faculty's Smart Village trip, second of three": "الصورة الثانية من رحلة القرية الذكية", "Smart Village trip, April 2025 - photo 2": "رحلة القرية الذكية، أبريل 2025 - صورة 2", "Photo from the faculty's Smart Village trip, third of three": "الصورة الثالثة من رحلة القرية الذكية", "Smart Village trip, April 2025 - photo 3": "رحلة القرية الذكية، أبريل 2025 - صورة 3"});
  AR['19 December 2025'] = '19 ديسمبر 2025';
  Object.assign(AR, {"19 December 2025": "19 ديسمبر 2025", "0 words (required: 1000 to 3000)": "0 كلمة (المطلوب: من 1000 إلى 3000)", "All News": "كل الأخبار", "The university has published the official academic calendar for the Fall 2026 semester. Please check it carefully so you don't miss any important dates.": "نشرت الجامعة التقويم الأكاديمي الرسمي لفصل خريف 2026. برجاء مراجعته بعناية حتى لا تفوتك أي مواعيد مهمة.", "View on Facebook": "عرض على فيسبوك", "Academic Calendar, Fall 2026": "التقويم الأكاديمي، خريف 2026", "Online registration starts tomorrow,": "يبدأ التسجيل الإلكتروني غدًا،", "9 September 2026": "9 سبتمبر 2026", ", and ends on": "، وينتهي يوم", "17 September 2026": "17 سبتمبر 2026", "Registration link": "رابط التسجيل", "Register through the Unicode portal:": "سجّل من خلال بوابة Unicode:", "Open Unicode": "افتح Unicode", "How to register": "طريقة التسجيل", "An explanatory video walks you through the registration process, step by step.": "فيديو توضيحي يشرح خطوات التسجيل خطوة بخطوة.", "We're waiting for you in our": "ننتظركم في", "First Contest": "المسابقة الأولى", ", organized by the ICPC Sinai Community!": "التي ينظمها مجتمع ICPC بسيناء!", "Think. Try. Submit.": "فكّر. حاول. أرسل الحل.", "Solve problems, show your skills, and be the best!": "حل المسائل، وأظهر مهاراتك، وكن الأفضل!", "Whether you're a beginner or already training with a team, this is your chance to practice real competitive programming in a friendly contest. Bring your ideas, your laptop, and your friends.": "سواء كنت مبتدئًا أو تتدرب بالفعل مع فريق، فهذه فرصتك لممارسة البرمجة التنافسية في مسابقة ودية. أحضر أفكارك وحاسوبك وأصدقاءك.", "Contest details": "تفاصيل المسابقة", "Contest": "المسابقة", "Sunday, 1 November 2026": "الأحد 1 نوفمبر 2026", "Time": "الوقت", "6:00 PM": "6:00 مساءً", "Location": "المكان", "F004 Hall": "قاعة F004", "Hosted by": "المنظم", "ICPC Sinai Community": "مجتمع ICPC بسيناء", "See you there!": "نراكم هناك!", "ICPC Sinai Community, First Contest": "مجتمع ICPC بسيناء، المسابقة الأولى", "Second Contest": "المسابقة الثانية", "Sunday, 22 November 2026": "الأحد 22 نوفمبر 2026", "ICPC Sinai Community, Second Contest": "مجتمع ICPC بسيناء، المسابقة الثانية", "Third Contest": "المسابقة الثالثة", "Monday, 30 November 2026": "الاثنين 30 نوفمبر 2026", "ICPC Sinai Community, Third Contest": "مجتمع ICPC بسيناء، المسابقة الثالثة", "Peace be upon you, and we hope you are all doing well.": "السلام عليكم، ونتمنى أن تكونوا جميعًا بخير.", "We are pleased to announce that the": "يسعدنا أن نعلن أن", "ACM Orientation": "اللقاء التعريفي لفرع ACM", "will be held tomorrow, God willing, on the ground floor of the Faculty of Engineering building.": "سيقام غدًا بإذن الله في الدور الأرضي بمبنى كلية الهندسة.", "On track. Onward. Together.": "على الطريق. إلى الأمام. معًا.", "The future starts here. Welcome back to the new season!": "المستقبل يبدأ من هنا. أهلًا بكم في الموسم الجديد!", "We look forward to your attendance and participation, and we would be delighted to meet you all.": "نتطلع إلى حضوركم ومشاركتكم، ويسعدنا لقاؤكم جميعًا.", "Event details": "تفاصيل الفعالية", "Event": "الفعالية", "30 November 2026": "30 نوفمبر 2026", "Ground Floor, Faculty of Engineering building": "الدور الأرضي، مبنى كلية الهندسة", "See you soon, God willing.": "نراكم قريبًا بإذن الله.", "Follow Them on Facebook": "تابعهم على فيسبوك", "ACM Sinai Student Chapter, Orientation": "فرع ACM الطلابي بسيناء، اللقاء التعريفي", "Bassma Family Invites You to Its Orientation Day": "أسرة بسمة تدعوكم ليومها التعريفي", "Bassma Family welcomes the students of the Faculty of Information Technology at Sinai University to a lively orientation day.": "ترحب أسرة بسمة بطلاب كلية تكنولوجيا المعلومات بجامعة سيناء في يوم تعريفي مليء بالحيوية.", "A new beginning, diverse ideas, and the chance to build a memorable university experience. Bassma Family at the Faculty of Information Technology and Computer Science, Arish Branch, organized orientation days to welcome students, introduce the family's activities and fields, and invite everyone who wants to join and try a new student experience.": "بداية جديدة وأفكار متنوعة وفرصة لصنع تجربة جامعية لا تُنسى. نظمت أسرة بسمة بكلية تكنولوجيا المعلومات وعلوم الحاسب، فرع العريش، أيامًا تعريفية للترحيب بالطلاب، والتعريف بأنشطة الأسرة ومجالاتها، ودعوة الراغبين إلى الانضمام وخوض تجربة طلابية جديدة.", "Get to know our family, and be part of our journey!": "تعرّف على أسرتنا وكن جزءًا من رحلتنا!", "10 October 2026": "10 أكتوبر 2026", "Building F, Ground Floor": "مبنى F، الدور الأرضي", "Bassma Family": "أسرة بسمة", "Open to": "متاح لـ", "All IT students who want to join": "جميع طلاب تكنولوجيا المعلومات الراغبين في الانضمام", "Sinai University... a complete university experience, and a student community that makes a difference.": "جامعة سيناء... تجربة جامعية متكاملة ومجتمع طلابي يصنع الفرق.", "Bassma Family Orientation Day invitation poster": "ملصق دعوة اليوم التعريفي لأسرة بسمة", "Bassma Family, Orientation Day": "أسرة بسمة، اليوم التعريفي"});
  Object.assign(AR, {"Ready to turn your start in programming into a real competitive journey that changes the way you think? 🚀": "هل أنت مستعد لتحويل بدايتك في البرمجة إلى رحلة تنافسية حقيقية تغيّر طريقة تفكيرك؟ 🚀", "Whether you've just started your first year and you're wondering, \"What even is ICPC? Do I need to know how to code already?\", or you're further along and waiting for the moment to form your team and start competing, this session is for you!": "سواء كنت قد بدأت للتو عامك الأول وتتساءل: \"ما هو ICPC أصلًا؟ وهل يجب أن أعرف البرمجة من قبل؟\"، أو قطعت شوطًا وتنتظر لحظة تكوين فريقك وبدء المنافسة، فهذه الجلسة لك!", "What we'll cover": "ما الذي سنتناوله", "What problem solving is, and why it matters for your programming future.": "ما هو حل المسائل، ولماذا يهم مستقبلك البرمجي.", "What ICPC is, with all of its stages.": "ما هو ICPC بكل مراحله.", "The road to competitions: how to build a well-rounded team and experience the thrill of the challenge, the balloons, and the official qualifiers.": "الطريق إلى المسابقات: كيف تكوّن فريقًا متكاملًا وتعيش متعة التحدي والبالونات والتصفيات الرسمية.", "We'll answer all your questions, and many more, on Orientation day.": "سنجيب عن كل أسئلتكم وأكثر في اليوم التعريفي.", "⚠️ The session is open to everyone, with priority for": "⚠️ الجلسة مفتوحة للجميع، مع أولوية لـ", "Batch 260": "دفعة 260", "Monday, 12 October 2026": "الاثنين 12 أكتوبر 2026", "4:00 PM": "4:00 مساءً", "Seminar Hall, Ground Floor": "قاعة السيمينار، الدور الأرضي", "Register now through the form. Seats are limited by hall capacity.": "سجّل الآن من خلال النموذج. المقاعد محدودة بسعة القاعة.", "Register Now": "سجّل الآن", "We're very excited to meet you, answer all your questions, and take the first step in the challenge together. Don't miss the chance! 🔥": "متحمسون جدًا للقائكم والإجابة عن أسئلتكم وخوض أولى خطوات التحدي معًا. لا تفوّت الفرصة! 🔥", "ICPC Sinai Community Orientation Session poster": "ملصق الجلسة التعريفية لمجتمع ICPC بسيناء", "ICPC Sinai Community, Orientation Session poster": "مجتمع ICPC بسيناء، ملصق الجلسة التعريفية", "We're happy to host": "يسعدنا أن نستضيف", "at Sinai University in Arish. Join us and take part in this program offered by ITIDA and TIEC!": "في جامعة سيناء بالعريش. انضم إلينا وشارك في هذا البرنامج المقدم من ITIDA وTIEC!", "Don't miss the chance to learn, build your skills, and meet people who share your passion. All students are invited to apply.": "لا تفوّت فرصة التعلم وبناء مهاراتك ومقابلة من يشاركونك الشغف. الدعوة مفتوحة لجميع الطلاب للتقديم.", "Program schedule": "جدول البرنامج", "On campus": "في الحرم الجامعي", "Wednesday 7 and Thursday 8 October 2026, 10:00 AM to 4:00 PM": "الأربعاء 7 والخميس 8 أكتوبر 2026، من 10:00 صباحًا إلى 4:00 مساءً", "Building F, Sinai University, Arish": "مبنى F، جامعة سيناء، العريش", "Online": "عبر الإنترنت", "10, 11 and 12 October 2026, 5:00 PM to 10:00 PM": "10 و11 و12 أكتوبر 2026، من 5:00 مساءً إلى 10:00 مساءً", "Apply by": "آخر موعد للتقديم", "4 October 2026": "4 أكتوبر 2026", "How to join": "كيفية الانضمام", "Register your details through the form below, and check the program page for more information.": "سجّل بياناتك من خلال النموذج أدناه، وراجع صفحة البرنامج لمزيد من المعلومات.", "Program Info": "معلومات البرنامج", "And don't forget to tag your friend from Arish!": "ولا تنسَ أن تشير إلى صديقك من العريش!", "Innovegypt in Arish at Sinai University poster": "ملصق Innovegypt في العريش بجامعة سيناء", "Innovegypt in Arish, program poster": "Innovegypt في العريش، ملصق البرنامج", "Are You Ready for the Orientation Days?": "هل أنت مستعد لأيام التعريف؟", "Today, you're more than a new student. You're officially one of": "اليوم أنت أكثر من طالب جديد. أنت رسميًا أحد", "The Legacy Keepers": "حماة الإرث", "For the next four years, you'll discover your potential, create lifelong memories, and leave your own mark on Sinai University's story. Welcome home.": "خلال السنوات الأربع القادمة ستكتشف إمكاناتك، وتصنع ذكريات تدوم، وتترك بصمتك في قصة جامعة سيناء. أهلًا بك في بيتك.", "A new chapter begins at Sinai University. Check out the Orientation Week schedule and make sure you know when and where to be as you take your first steps into university life.": "فصل جديد يبدأ في جامعة سيناء. اطّلع على جدول أسبوع التعريف وتأكد من معرفة المواعيد والأماكن مع أولى خطواتك في الحياة الجامعية.", "Orientation days at a glance": "أيام التعريف في لمحة", "Dates": "المواعيد", "Wednesday 16 and Thursday 17 September 2026": "الأربعاء 16 والخميس 17 سبتمبر 2026", "Faculty": "الكلية", "Information Technology & Computer Science": "تكنولوجيا المعلومات وعلوم الحاسب", "Sinai University, Arish Branch": "جامعة سيناء، فرع العريش", "Who": "الفئة", "All new students, The Legacy Keepers": "جميع الطلاب الجدد، حماة الإرث", "Why it matters": "لماذا هي مهمة", "Orientation days are the best way to start your university life with confidence. They're your chance to meet your new classmates, get to know the faculty and the campus, and ask every question you have before classes begin.": "أيام التعريف أفضل طريقة لتبدأ حياتك الجامعية بثقة. هي فرصتك لمقابلة زملائك الجدد، والتعرف على الكلية والحرم الجامعي، وطرح كل أسئلتك قبل بدء الدراسة.", "Make sure to attend both days, arrive on time, and bring your enthusiasm. The start of the journey is just as important as the finish line.": "احرص على حضور اليومين في الموعد وبحماس. بداية الرحلة لا تقل أهمية عن خط النهاية.", "Our Faculty Orientation Days: September 16-17": "أيام التعريف بكليتنا: 16-17 سبتمبر", "Your journey starts here. Welcome, Legacy Keepers!": "رحلتك تبدأ من هنا. أهلًا يا حماة الإرث!", "Sinai University... Success Through Generations": "جامعة سيناء... نجاح عبر الأجيال", "Orientation, first day": "التعريف، اليوم الأول", "Day 1, Wednesday 16 September": "اليوم 1، الأربعاء 16 سبتمبر", "Orientation, second day": "التعريف، اليوم الثاني", "Day 2, Thursday 17 September": "اليوم 2، الخميس 17 سبتمبر", "The Faculty of Information Technology at Sinai University Arish has published the Mid-Term exam schedule for Fall 2026 (2026/2027). Exams run from": "نشرت كلية تكنولوجيا المعلومات بجامعة سيناء بالعريش جدول امتحانات منتصف الفصل لخريف 2026 (2026/2027). تُعقد الامتحانات من", "7 to 17 November 2026": "7 إلى 17 نوفمبر 2026", "Browse the full table, or switch to": "تصفّح الجدول الكامل، أو انتقل إلى", "Day by Day": "يومًا بيوم", "to see one day at a time.": "لعرض كل يوم على حدة.", "Find your course": "ابحث عن مادتك", "Type a course name or code, e.g. Data Structures or INT 421": "اكتب اسم المادة أو كودها، مثل Data Structures أو INT 421", "Full Schedule": "الجدول الكامل", "Day & Date": "اليوم والتاريخ", "Slot": "الفترة", "Course Code": "كود المادة", "Course Title": "اسم المادة", "Saturday": "السبت", "Electronics": "إلكترونيات", "Introduction to Electronics": "مقدمة في الإلكترونيات", "Data Structures": "هياكل البيانات", "Network Operations & Administration": "تشغيل وإدارة الشبكات", "Logic Design": "التصميم المنطقي", "Computer Architecture": "معمارية الحاسب", "Multimedia": "الوسائط المتعددة", "Sunday": "الأحد", "Introduction to Computer Science": "مقدمة في علوم الحاسب", "Intro. to Computer & Internet Tech": "مقدمة في تكنولوجيا الحاسب والإنترنت", "Object Oriented Programming": "البرمجة كائنية التوجه", "Computer Programming (2)": "برمجة الحاسب (2)", "Computer Graphics": "الرسم بالحاسب", "Structured Programming": "البرمجة الهيكلية", "Computer Programming (1)": "برمجة الحاسب (1)", "Digital Multimedia": "الوسائط الرقمية المتعددة", "Statistics & Probability": "الإحصاء والاحتمالات", "Monday": "الاثنين", "Sinai History": "تاريخ سيناء", "Information Engineering": "هندسة المعلومات", "Numerical Methods": "الطرق العددية", "Operating Systems 2": "نظم التشغيل 2", "Computer Networks": "شبكات الحاسب", "Selected Topics in IT": "موضوعات مختارة في تكنولوجيا المعلومات", "Database Systems": "نظم قواعد البيانات", "Tuesday": "الثلاثاء", "Communication Skills": "مهارات الاتصال", "Effective Communication and Presentation Skills": "مهارات التواصل والعرض الفعّال", "Web Technology": "تكنولوجيا الويب", "Website Design & Implementation": "تصميم وتنفيذ المواقع", "Societal Issues": "قضايا مجتمعية", "Pattern Recognition": "التعرف على الأنماط", "Wednesday": "الأربعاء", "English Course": "مقرر اللغة الإنجليزية", "English Language": "اللغة الإنجليزية", "English 1": "اللغة الإنجليزية 1", "Computational Mathematics for Learning and Data Science": "الرياضيات الحسابية للتعلم وعلم البيانات", "Digital Signal Processing": "معالجة الإشارات الرقمية", "Calculus": "التفاضل والتكامل", "Artificial Intelligence": "الذكاء الاصطناعي", "Thursday": "الخميس", "Math 1": "رياضيات 1", "Discrete Mathematics": "الرياضيات المتقطعة", "Parallel Processing": "المعالجة المتوازية", "Composition + Technical Writing": "الإنشاء والكتابة الفنية", "Image Processing": "معالجة الصور", "Technical and Scientific Writing": "الكتابة الفنية والعلمية", "Friday": "الجمعة", "Probability and Statistics Applications in Computer": "تطبيقات الاحتمالات والإحصاء في الحاسب", "Data Communications": "اتصالات البيانات", "Broadband Network & Communication": "شبكات واتصالات النطاق العريض", "Math 3": "رياضيات 3", "Linear Algebra": "الجبر الخطي", "Software Engineering": "هندسة البرمجيات", "Network-Based Multimedia": "الوسائط المتعددة عبر الشبكات", "Wireless & Mobile Networks": "الشبكات اللاسلكية والمحمولة", "Introduction to Information Systems": "مقدمة في نظم المعلومات", "Mathematics 2": "الرياضيات 2", "Math 2": "رياضيات 2", "Programming for WWW": "برمجة الويب", "Introduction to Systems & Informatics": "مقدمة في النظم والمعلوماتية", "File Organization & Processing": "تنظيم ومعالجة الملفات", "Information & Network Security": "أمن المعلومات والشبكات", "Introduction to Operations Research": "مقدمة في بحوث العمليات", "Creative Thinking": "التفكير الإبداعي", "Sat": "السبت", "Sun": "الأحد", "Mon": "الاثنين", "Tue": "الثلاثاء", "Wed": "الأربعاء", "Thu": "الخميس", "Fri": "الجمعة", "The Final Exam schedule for the Faculty of Information Technology, Sinai University Arish, is now out for Fall 2026 (Academic Year 2026/2027). Exams run from": "صدر جدول الامتحانات النهائية لكلية تكنولوجيا المعلومات بجامعة سيناء بالعريش لخريف 2026 (العام الأكاديمي 2026/2027). تُعقد الامتحانات من", "2 to 17 January 2027": "2 إلى 17 يناير 2027", "to see one day at a time. Check your courses carefully and plan your revision. Good luck!": "لعرض كل يوم على حدة. راجع موادك جيدًا وخطط لمذاكرتك. بالتوفيق!", "WDT Project": "مشروع WDT", "IT Project (2)": "مشروع تكنولوجيا المعلومات (2)"});
  Object.assign(AR, {"All Articles": "كل المقالات", "Malak Mahmoud · Batch 240 · 6 min read": "ملك محمود · دفعة 240 · قراءة 6 دقائق", "ICPC, the International Collegiate Programming Contest, is one of the oldest and biggest programming competitions for university students. Teams of three share one computer and race to solve as many problems as they can in five hours. This guide explains how the contest works, how teams move from local rounds to the world finals, and why you don't need to be an expert to start.": "ICPC، المسابقة الدولية الجامعية للبرمجة، من أقدم وأكبر مسابقات البرمجة لطلاب الجامعات. تتشارك فرق من ثلاثة طلاب جهاز كمبيوتر واحدًا وتتسابق لحل أكبر عدد من المسائل في خمس ساعات. يشرح هذا الدليل نظام المسابقة، وكيف تنتقل الفرق من الجولات المحلية إلى النهائيات العالمية، ولماذا لا تحتاج أن تكون خبيرًا لتبدأ.", "What does ICPC mean?": "ماذا يعني ICPC؟", "ICPC stands for International Collegiate Programming Contest. It is a contest for university students. In the contest, you solve problems by writing code. You do not build a website or an app. You read a problem, think about it, and write a program that gives the right answer.": "ICPC اختصار لـ International Collegiate Programming Contest، وهي مسابقة لطلاب الجامعات تحل فيها المسائل بكتابة الكود. لا تبني موقعًا أو تطبيقًا، بل تقرأ المسألة وتفكر فيها وتكتب برنامجًا يعطي الإجابة الصحيحة.", "Many people call it the Olympics of programming. Students from thousands of universities around the world join it every year. It is a big event, but the idea is simple: solve problems, work with your team, and enjoy the challenge.": "يسميها كثيرون أولمبياد البرمجة. يشارك فيها كل عام طلاب من آلاف الجامعات حول العالم. هي حدث كبير، لكن فكرتها بسيطة: حل المسائل، واعمل مع فريقك، واستمتع بالتحدي.", "How does a contest work?": "كيف تسير المسابقة؟", "A normal contest has these rules:": "للمسابقة المعتادة هذه القواعد:", "Each team has": "يتكون كل فريق من", "three students": "ثلاثة طلاب", "The team has only": "لدى الفريق فقط", "one computer": "جهاز كمبيوتر واحد", "The contest lasts about": "تستمر المسابقة حوالي", "five hours": "خمس ساعات", "There are around ten problems, and some are easy and some are hard.": "توجد حوالي عشر مسائل، بعضها سهل وبعضها صعب.", "Why only one computer? Because it makes teamwork very important. While one student types, the other two can read problems, plan solutions, or find mistakes. A good team does not waste time. Everyone always has something to do.": "لماذا جهاز واحد فقط؟ لأن ذلك يجعل العمل الجماعي مهمًا جدًا. بينما يكتب طالب، يستطيع الآخران قراءة المسائل أو التخطيط للحلول أو البحث عن الأخطاء. الفريق الجيد لا يضيع الوقت، فكل فرد لديه دائمًا ما يفعله.", "How do you win?": "كيف تفوز؟", "You send your code to a judge. The judge is a computer program. It runs your code on secret tests and tells you if your answer is right or wrong. You cannot argue with the judge, and that is what makes it fair.": "ترسل الكود إلى المُحكّم، وهو برنامج كمبيوتر يشغّل الكود على اختبارات سرية ويخبرك إن كانت إجابتك صحيحة أم خاطئة. لا يمكنك مجادلته، وهذا ما يجعل المسابقة عادلة.", "The team that solves the most problems wins. If two teams solve the same number, the team with less": "الفريق الذي يحل أكبر عدد من المسائل يفوز. وإذا تساوى فريقان، يفوز الفريق صاحب", "penalty time": "وقت العقوبة", "wins. Penalty time is the time you needed to solve the problems, plus extra minutes for every wrong answer you sent before. So you should test your code before you send it.": "الأقل. وقت العقوبة هو الوقت الذي استغرقته في حل المسائل، مضافًا إليه دقائق عن كل إجابة خاطئة أرسلتها قبل الصحيحة. لذا اختبر الكود قبل إرساله.", "What about the balloons?": "وماذا عن البالونات؟", "In ICPC, every team gets a balloon each time it solves a problem. Each problem has its own color. So when you look around the room, you can see which teams are doing well. It is a fun tradition, and teams are very proud of their balloons.": "في ICPC يحصل الفريق على بالونة كلما حل مسألة، ولكل مسألة لونها. فعندما تنظر حولك في القاعة ترى الفرق المتقدمة. إنه تقليد ممتع، والفرق تفخر ببالوناتها.", "What are the stages of ICPC?": "ما مراحل ICPC؟", "ICPC has several steps. A team cannot go straight to the top. First, it has to win in smaller contests.": "تتكون ICPC من عدة مراحل. لا يصل الفريق إلى القمة مباشرة، بل عليه أولًا الفوز في مسابقات أصغر.", "University contests.": "مسابقات الجامعة.", "Each university holds its own contest to choose its best teams.": "تنظم كل جامعة مسابقتها لاختيار أفضل فرقها.", "Regional contests.": "المسابقات الإقليمية.", "The best teams meet other universities from their area. In Egypt and the Arab world, there are well known regional and national contests.": "تلتقي أفضل الفرق بفرق جامعات أخرى في منطقتها. وفي مصر والعالم العربي مسابقات إقليمية ومحلية معروفة.", "World Finals.": "النهائيات العالمية.", "The best teams from all regions travel to one place and compete against the best in the world.": "تسافر أفضل الفرق من كل المناطق إلى مكان واحد وتتنافس مع الأفضل في العالم.", "Most students will never reach the World Finals, and that is okay. Even the first step is a great experience.": "معظم الطلاب لن يصلوا إلى النهائيات العالمية، ولا بأس بذلك. حتى الخطوة الأولى تجربة رائعة.", "Do I need to be an expert?": "هل يجب أن أكون خبيرًا؟", "No. This is the biggest myth about ICPC. Many strong programmers started with almost nothing. They learned one language, solved easy problems, and got a little better each week.": "لا. هذه أكبر خرافة عن ICPC. بدأ كثير من المبرمجين الأقوياء من الصفر تقريبًا، فتعلموا لغة واحدة، وحلوا مسائل سهلة، وتحسنوا قليلًا كل أسبوع.", "What you need at the start:": "ما تحتاجه في البداية:", "The basics of one language, like C++, Java or Python.": "أساسيات لغة واحدة، مثل C++ أو Java أو Python.", "Loops, if statements, arrays and strings.": "الحلقات التكرارية والجمل الشرطية والمصفوفات والنصوص.", "The wish to learn and the patience to try again.": "الرغبة في التعلم والصبر على المحاولة مرة أخرى.", "You do not need advanced math or years of experience. You will learn the rest on the way.": "لا تحتاج إلى رياضيات متقدمة أو سنوات من الخبرة، ستتعلم الباقي في الطريق.", "What is problem solving?": "ما هو حل المسائل؟", "Problem solving is the skill behind ICPC. A problem is a short story with numbers, and you must find a way to answer it. For example: you have a list of numbers, and you must find the biggest one. This is easy. Then the list becomes one million numbers, and the program must finish in two seconds. Now you must think about a smart way, not only a way that works.": "حل المسائل هو المهارة التي تقوم عليها ICPC. المسألة قصة قصيرة بها أرقام، وعليك إيجاد طريقة لحلها. مثلًا: لديك قائمة أرقام وعليك إيجاد أكبرها. هذا سهل. ثم تصبح القائمة مليون رقم، ويجب أن ينتهي البرنامج في ثانيتين. هنا عليك التفكير في طريقة ذكية، لا مجرد طريقة تعمل.", "This skill is useful far outside contests. Companies like programmers who can think clearly, break a big problem into small parts, and test their ideas. Many job interviews use problems that look like contest problems.": "هذه المهارة مفيدة خارج المسابقات أيضًا. تفضل الشركات المبرمجين الذين يفكرون بوضوح ويقسمون المشكلة الكبيرة إلى أجزاء صغيرة ويختبرون أفكارهم. وتستخدم مقابلات عمل كثيرة مسائل تشبه مسائل المسابقات.", "Why should you join?": "لماذا تشارك؟", "You learn faster.": "تتعلم أسرع.", "Solving problems teaches you more than only watching lessons.": "حل المسائل يعلمك أكثر من مشاهدة الدروس فقط.", "You get better at your courses.": "تتحسن في موادك الدراسية.", "Data structures and algorithms become much easier.": "تصبح هياكل البيانات والخوارزميات أسهل بكثير.", "You make friends.": "تكوّن صداقات.", "Your teammates will be people you trust.": "سيكون زملاء فريقك أشخاصًا تثق بهم.", "You prepare for your career.": "تستعد لمسارك المهني.", "Interviews often test the same skills.": "كثيرًا ما تختبر المقابلات المهارات نفسها.", "It is fun.": "التجربة ممتعة.", "The feeling when your code finally gets \"Accepted\" is great.": "شعورك حين يحصل الكود أخيرًا على \"Accepted\" رائع.", "Many students say the best part is not the prize. It is the feeling of getting better every week. You solve a problem today that you could not even understand last month, and that feeling keeps you motivated to continue.": "يقول طلاب كثيرون إن أجمل ما فيها ليس الجائزة، بل شعور التحسن كل أسبوع. تحل اليوم مسألة لم تكن تفهمها الشهر الماضي، وهذا الشعور يحفزك على الاستمرار.", "How can you start?": "كيف تبدأ؟", "Here is a simple plan for beginners:": "إليك خطة بسيطة للمبتدئين:", "Pick": "اختر", "one": "لغة واحدة", "language and learn its basics. Do not try to learn three at the same time.": "وتعلم أساسياتها. لا تحاول تعلم ثلاث لغات في وقت واحد.", "Solve easy problems on websites like Codeforces, AtCoder or LeetCode. Start with the easiest level.": "حل مسائل سهلة على مواقع مثل Codeforces أو AtCoder أو LeetCode. ابدأ بأسهل مستوى.", "Solve one or two problems every day. A little each day is better than a lot once a month.": "حل مسألة أو مسألتين يوميًا. القليل كل يوم أفضل من الكثير مرة في الشهر.", "Read the solution when you are stuck for a long time, then solve the problem again by yourself the next day.": "اقرأ الحل عندما تتعثر لوقت طويل، ثم أعد حل المسألة بنفسك في اليوم التالي.", "Find teammates. Join our ICPC Sinai Community and practice together.": "ابحث عن زملاء فريق. انضم إلى مجتمع ICPC بسيناء وتدربوا معًا.", "Join our local contests. They are made for beginners too.": "شارك في مسابقاتنا المحلية، فهي معدة للمبتدئين أيضًا.", "Common mistakes": "أخطاء شائعة", "Giving up too early.": "الاستسلام مبكرًا.", "Every programmer gets stuck. It is normal.": "كل مبرمج يتعثر، وهذا طبيعي.", "Copying solutions.": "نسخ الحلول.", "If you only copy, you learn nothing. Try first, then read.": "إذا اكتفيت بالنسخ فلن تتعلم شيئًا. حاول أولًا ثم اقرأ.", "Not testing.": "عدم الاختبار.", "Always try your code on small examples before you send it.": "جرّب الكود دائمًا على أمثلة صغيرة قبل إرساله.", "Working alone for too long.": "العمل منفردًا لفترة طويلة.", "A team makes you faster and the journey more fun.": "الفريق يجعلك أسرع والرحلة أمتع.", "Final words": "كلمة أخيرة", "ICPC is not only for geniuses. It is for students who are curious and ready to practice. Start small, be patient, and keep going. In a few months, you will see how much you have grown. And maybe one day, you will be the one celebrating with a balloon on your table.": "ICPC ليست للعباقرة فقط، بل للطلاب الفضوليين المستعدين للتدريب. ابدأ صغيرًا، واصبر، وواصل. خلال بضعة أشهر سترى كم تطورت، وربما تكون يومًا من يحتفل ببالونة على طاولته.", "Do you want to start? Come to our next contest, find your team, and solve your first problem. We will be waiting for you.": "هل تريد أن تبدأ؟ تعال إلى مسابقتنا القادمة، وكوّن فريقك، وحل أول مسألة. سنكون في انتظارك.", "Have something to teach?": "لديك ما تعلّمه لغيرك؟", "Write your own article and share it with the faculty.": "اكتب مقالك وشاركه مع الكلية."});
  var MONTHS = {Jan:'يناير',Feb:'فبراير',Mar:'مارس',Apr:'أبريل',May:'مايو',Jun:'يونيو',Jul:'يوليو',Aug:'أغسطس',Sep:'سبتمبر',Oct:'أكتوبر',Nov:'نوفمبر',Dec:'ديسمبر'};
  var RULES = [
    [/^\d\d:\d\d [AP]M - \d\d:\d\d [AP]M$/, function (t) { return t.replace(/AM/g, 'ص').replace(/PM/g, 'م'); }],
    [/^Read: (.*)$/, function (all, x) { return 'اقرأ: ' + (AR[x] || x); }],
    [/^(\d{1,2}) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (\d{4})$/, function (all, d, m, y) { return d + ' ' + MONTHS[m] + ' ' + y; }],
    [/^(\d+) words \(required: 1000 to 3000\)$/, '$1 كلمة (المطلوب: من 1000 إلى 3000)'],
    [/^(\d+) results? for (.*)$/, 'عدد النتائج: $1 عن $2']
  ];
  var lang = 'en';
  try { lang = localStorage.getItem('lang') || 'en'; } catch (e) {}

  function translate(s) {
    var t = s.replace(/\s+/g, ' ').trim();
    var out = AR.hasOwnProperty(t) ? AR[t] : null;
    RULES.forEach(function (r) { if (r[0].test(t)) out = t.replace(r[0], r[1]); });
    return out === null ? s : s.match(/^\s*/)[0] + out + s.match(/\s*$/)[0];
  }
  // remembers the English value, so switching back restores it exactly
  function swap(obj, key) {
    var store = obj._i18n || (obj._i18n = {}), now = obj[key];
    if (!store[key] || now !== store[key].shown) store[key] = { en: now };
    var next = lang === 'ar' ? translate(store[key].en) : store[key].en;
    store[key].shown = next;
    if (next !== now) obj[key] = next;
  }
  var btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'lang-toggle';

  function apply() {
    observer.disconnect();
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    // options keep their English value, because the form logic depends on it
    document.querySelectorAll('option:not([value])').forEach(function (o) { o.value = o.text; });
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT), node;
    while ((node = walker.nextNode())) {
      if (!node.parentNode.closest('script,style,textarea,.lang-toggle')) swap(node, 'nodeValue');
    }
    document.querySelectorAll('[placeholder],[aria-label],[alt]').forEach(function (el) {
      ['placeholder', 'aria-label', 'alt'].forEach(function (a) {
        if (!el.hasAttribute(a)) return;
        var proxy = el['_a' + a] || (el['_a' + a] = {});
        proxy.v = el.getAttribute(a);
        swap(proxy, 'v');
        el.setAttribute(a, proxy.v);
      });
    });
    var page = apply.title || (apply.title = document.title);
    document.title = lang === 'ar' ? translate(page.split(' | ')[0]) + ' | IT Stack – كلية تكنولوجيا المعلومات' : page;
    btn.textContent = lang === 'ar' ? 'English' : 'العربية';
    observer.observe(document.body, { childList: true, subtree: true, characterData: true });
  }
  var observer = new MutationObserver(apply);
  btn.addEventListener('click', function () {
    lang = lang === 'ar' ? 'en' : 'ar';
    try { localStorage.setItem('lang', lang); } catch (e) {}
    apply();
    var search = document.getElementById('news-search');
    if (search) search.dispatchEvent(new Event('input'));
  });

  var style = document.createElement('style');
  style.textContent = '.lang-toggle{background:none;border:1px solid currentColor;border-radius:999px;padding:6px 14px;color:#fff;font:inherit;cursor:pointer}' +
    '[dir=rtl] body{text-align:right}[dir=rtl] .hero,[dir=rtl] .success{text-align:center}' +
    '[dir=rtl] h1,[dir=rtl] h2,[dir=rtl] h3{letter-spacing:0}' +
    '[dir=rtl] input[type=file]::file-selector-button{margin-right:0;margin-left:12px}' +
    '[dir=rtl] select{background-position:left 15px center;padding-right:15px;padding-left:42px}' +
    '[dir=rtl] .footer-cta-arrow,[dir=rtl] .back-link::before{transform:scaleX(-1)}';
  document.head.appendChild(style);
  var links = document.querySelector('nav .nav-links') || document.querySelector('nav');
  if (links) links.appendChild(btn);
  apply();


  Object.assign(AR, {
  /* ===== Article: How to prepare for your first programming contest ===== */
  "How to prepare for your first programming contest": "كيف تستعد لأول مسابقة برمجة",
  "Toqa Badr · Batch 230 · 6 min read": "تقى بدر · دفعة 230 · قراءة 6 دقائق",
  "Your first contest can feel scary, but the right habits make it much easier. Learn one language well, practice a few small problems every day, and train with your team before the real day. Here is a simple plan you can follow, step by step.": "قد تبدو مسابقتك الأولى مخيفة، لكن العادات الصحيحة تجعلها أسهل بكثير. تعلّم لغة واحدة جيدًا، وتدرّب على بضع مسائل صغيرة يوميًا، وتدرّب مع فريقك قبل اليوم الحقيقي. إليك خطة بسيطة يمكنك اتباعها خطوة بخطوة.",

  "Your first contest is not a test": "مسابقتك الأولى ليست اختبارًا",
  "Many students feel afraid before their first contest. They think, \"What if I solve nothing?\" Here is the truth: almost everyone solves very little in their first contest. It is normal. A first contest is not an exam. It is a chance to learn how contests feel, and every contest makes you stronger.": "يشعر كثير من الطلاب بالخوف قبل مسابقتهم الأولى، ويفكرون: «ماذا لو لم أحل شيئًا؟» والحقيقة أن الجميع تقريبًا يحلون القليل جدًا في أول مسابقة، وهذا طبيعي. المسابقة الأولى ليست امتحانًا، بل فرصة لتعرف كيف تكون المسابقات، وكل مسابقة تجعلك أقوى.",
  "In this article, we give you a simple plan. You can follow it step by step, starting a few weeks before the contest.": "في هذا المقال نقدّم لك خطة بسيطة يمكنك اتباعها خطوة بخطوة، بدءًا من أسابيع قليلة قبل المسابقة.",

  "Step 1: Choose one language": "الخطوة 1: اختر لغة واحدة",
  "You cannot prepare well if you jump between languages. Choose one and stay with it. Most contest students use C++, Java or Python. C++ is very fast and popular in contests. Python is the easiest to read and write, but it can be slow on hard problems. If you are a beginner, any of them is fine. The best language is the one you understand.": "لا يمكنك الاستعداد جيدًا إذا تنقلت بين اللغات. اختر لغة واحدة والتزم بها. يستخدم معظم طلاب المسابقات C++ أو Java أو Python. لغة C++ سريعة جدًا وشائعة في المسابقات، وPython أسهل قراءةً وكتابةً لكنها قد تكون بطيئة في المسائل الصعبة. إذا كنت مبتدئًا فأيها مناسب، وأفضل لغة هي التي تفهمها.",
  "Learn these basics well:": "تعلّم هذه الأساسيات جيدًا:",
  "Variables, input and output.": "المتغيرات والإدخال والإخراج.",
  "If statements and loops.": "الجمل الشرطية والحلقات التكرارية.",
  "Arrays and strings.": "المصفوفات والنصوص.",
  "Functions.": "الدوال.",
  "Sorting a list.": "ترتيب قائمة.",
  "Input and output matter a lot. In contests, your program reads data from the keyboard and prints the answer. Practice this until it feels easy.": "الإدخال والإخراج مهمان جدًا. في المسابقات يقرأ برنامجك البيانات من لوحة المفاتيح ويطبع الإجابة، فتدرّب على ذلك حتى يصبح سهلًا.",

  "Step 2: Practice a little every day": "الخطوة 2: تدرّب قليلًا كل يوم",
  "It is better to practice 30 minutes every day than five hours on Friday. Your brain learns patterns slowly. Short and regular practice builds them.": "من الأفضل أن تتدرّب 30 دقيقة كل يوم من خمس ساعات يوم الجمعة، فالعقل يتعلم الأنماط ببطء، والتدريب القصير المنتظم يبنيها.",
  "Start with the easiest problems on Codeforces, AtCoder, LeetCode or similar sites. Try to solve each problem on your own for 20 to 30 minutes. If you cannot, read a hint or the solution, understand it, and close the page. The next day, solve the same problem again without help. This is how you really learn.": "ابدأ بأسهل المسائل على Codeforces أو AtCoder أو LeetCode أو مواقع مشابهة، وحاول حل كل مسألة بنفسك من 20 إلى 30 دقيقة. إذا لم تستطع فاقرأ تلميحًا أو الحل، وافهمه، ثم أغلق الصفحة. وفي اليوم التالي أعد حل المسألة نفسها دون مساعدة، وهكذا تتعلم حقًا.",

  "Step 3: Learn to read the problem": "الخطوة 3: تعلّم قراءة المسألة",
  "Many wrong answers come from reading too fast. Before you write any code, do this:": "كثير من الإجابات الخاطئة سببها القراءة السريعة. قبل كتابة أي كود افعل الآتي:",
  "Read the whole problem slowly.": "اقرأ المسألة كاملة ببطء.",
  "Write down the input and the output in your own words.": "اكتب الإدخال والإخراج بكلماتك.",
  "Look at the limits. They tell you how fast your solution must be.": "انظر إلى الحدود، فهي تخبرك بسرعة الحل المطلوبة.",
  "Try the examples by hand.": "جرّب الأمثلة يدويًا.",
  "Think of a simple idea first, then check if it is fast enough.": "فكّر في فكرة بسيطة أولًا، ثم تحقق إن كانت سريعة بما يكفي.",
  "If you spend three minutes understanding the problem, you can save thirty minutes of coding.": "إذا أنفقت ثلاث دقائق في فهم المسألة فقد توفّر ثلاثين دقيقة من البرمجة.",

  "Step 4: Know a few basic ideas": "الخطوة 4: اعرف بعض الأفكار الأساسية",
  "You do not need hard algorithms for your first contest. These simple ideas solve many beginner problems:": "لا تحتاج خوارزميات صعبة في مسابقتك الأولى، فهذه الأفكار البسيطة تحل كثيرًا من مسائل المبتدئين:",
  "Loops and counting.": "الحلقات والتعداد.",
  "Many easy problems only need a good loop.": "كثير من المسائل السهلة لا تحتاج إلا حلقة جيدة.",
  "Sorting.": "الترتيب.",
  "Putting things in order often makes the problem simple.": "ترتيب العناصر كثيرًا ما يبسّط المسألة.",
  "Strings.": "النصوص.",
  "Checking letters, counting words, finding patterns.": "فحص الحروف وعدّ الكلمات وإيجاد الأنماط.",
  "Simple math.": "الرياضيات البسيطة.",
  "Remainders, even and odd, and the biggest and smallest numbers.": "البواقي والزوجي والفردي وأكبر وأصغر الأعداد.",
  "After that, you can slowly learn bigger ideas like binary search, recursion and graphs. Take one idea at a time.": "بعد ذلك يمكنك تعلّم أفكار أكبر ببطء مثل البحث الثنائي والتكرار والرسوم البيانية، فكرة واحدة في كل مرة.",

  "Step 5: Practice with a team": "الخطوة 5: تدرّب مع فريق",
  "In ICPC, you work in a team of three. So practice as a team. Sit together with one computer, like in the real contest. Decide who types and who thinks. Change the roles from time to time.": "في ICPC تعمل ضمن فريق من ثلاثة، فتدرّب كفريق. اجلسوا معًا أمام جهاز واحد كما في المسابقة الحقيقية، وحددوا من يكتب ومن يفكر، وبدّلوا الأدوار من وقت لآخر.",
  "Good teams do these things:": "الفرق الجيدة تفعل الآتي:",
  "They read all the problems at the start and find the easy ones first.": "تقرأ كل المسائل في البداية وتحدد السهلة أولًا.",
  "They share the work: one person types, the others read the next problem.": "يتقاسمون العمل: شخص يكتب والآخرون يقرأون المسألة التالية.",
  "They talk calmly, even when something goes wrong.": "يتحدثون بهدوء حتى عند حدوث خطأ.",
  "They help each other find bugs.": "يساعد بعضهم بعضًا في إيجاد الأخطاء.",
  "Do a practice contest of two or three hours every week. It is the best preparation.": "أجروا مسابقة تدريبية من ساعتين إلى ثلاث كل أسبوع، فهي أفضل استعداد.",

  "Step 6: Prepare for the contest day": "الخطوة 6: استعد ليوم المسابقة",
  "A few days before the contest:": "قبل المسابقة بأيام قليلة:",
  "Check how the judge works. Know how to send a solution and how to read the answer.": "تعرّف على طريقة عمل المُحكّم، وكيف ترسل الحل وكيف تقرأ الإجابة.",
  "Prepare a short notes sheet if the rules allow it, with code you often use.": "جهّز ورقة ملاحظات قصيرة إن سمحت القواعد، فيها الكود الذي تستخدمه كثيرًا.",
  "Sleep well the night before. A tired brain makes silly mistakes.": "نم جيدًا الليلة السابقة، فالعقل المتعب يرتكب أخطاء سخيفة.",
  "Eat something and drink water before you start. Five hours is long.": "كُل واشرب الماء قبل البدء، فخمس ساعات طويلة.",

  "During the contest": "أثناء المسابقة",
  "When the contest starts, do not rush to the first problem. Use this plan:": "عند بدء المسابقة لا تتعجل إلى المسألة الأولى، واتبع هذه الخطة:",
  "Read all the problems quickly.": "اقرأ كل المسائل سريعًا.",
  "This takes ten or fifteen minutes.": "يستغرق ذلك عشر أو خمس عشرة دقيقة.",
  "Start with the easiest.": "ابدأ بالأسهل.",
  "Easy problems give points and make the team confident.": "المسائل السهلة تمنح نقاطًا وتزيد ثقة الفريق.",
  "Test before you send.": "اختبر قبل الإرسال.",
  "A wrong answer costs penalty time.": "الإجابة الخاطئة تكلّف وقت عقوبة.",
  "Do not get stuck.": "لا تتعثر.",
  "If a problem takes too long, leave it and try another one.": "إذا استغرقت مسألة وقتًا طويلًا فاتركها وجرّب أخرى.",
  "Watch the scoreboard.": "تابع لوحة النتائج.",
  "If many teams solved a problem, it is probably easy. Try it.": "إذا حلّت فرق كثيرة مسألة فربما تكون سهلة، فجرّبها.",

  "What to do when you get a wrong answer": "ماذا تفعل عند الحصول على إجابة خاطئة",
  "It happens to everyone. Stay calm and check these things:": "يحدث ذلك للجميع، فابق هادئًا وتحقّق من الآتي:",
  "Did you read the problem correctly?": "هل قرأت المسألة بشكل صحيح؟",
  "Does your code work for the smallest and the biggest possible input?": "هل يعمل كودك مع أصغر وأكبر إدخال ممكن؟",
  "Did you use the right data type? Big numbers need bigger types.": "هل استخدمت نوع البيانات الصحيح؟ الأعداد الكبيرة تحتاج أنواعًا أكبر.",
  "Is your code too slow for the limits?": "هل كودك بطيء أكثر من الحدود؟",
  "Did you print the answer in the right format?": "هل طبعت الإجابة بالتنسيق الصحيح؟",
  "Ask a teammate to read your code. A fresh pair of eyes finds mistakes fast.": "اطلب من زميل أن يقرأ كودك، فعين جديدة تجد الأخطاء بسرعة.",

  "After the contest": "بعد المسابقة",
  "The most important learning happens after the contest. Do these things:": "أهم تعلّم يحدث بعد المسابقة، فافعل الآتي:",
  "Read the solutions of the problems you did not solve.": "اقرأ حلول المسائل التي لم تحلها.",
  "Try to solve them again by yourself.": "حاول حلّها مرة أخرى بنفسك.",
  "Talk with your team: what went well, and what can be better?": "تحدث مع فريقك: ما الذي نجح؟ وما الذي يمكن تحسينه؟",
  "Write down the new ideas you learned.": "دوّن الأفكار الجديدة التي تعلمتها.",
  "This is called upsolving, and strong contestants do it every time.": "يُسمى ذلك «upsolving»، والمتنافسون الأقوياء يفعلونه كل مرة.",

  "Mistakes to avoid": "أخطاء يجب تجنّبها",
  "Waiting to be perfect.": "انتظار الكمال.",
  "You will never feel fully ready. Join anyway.": "لن تشعر أبدًا بأنك مستعد تمامًا، فشارك على أي حال.",
  "Comparing yourself to others.": "مقارنة نفسك بالآخرين.",
  "Compare yourself with the person you were last month.": "قارن نفسك بما كنت عليه الشهر الماضي.",
  "Only reading, not coding.": "القراءة فقط دون برمجة.",
  "You learn by typing, testing and making mistakes.": "تتعلم بالكتابة والاختبار وارتكاب الأخطاء.",
  "Ignoring the time.": "تجاهل الوقت.",
  "Check the clock often.": "انظر إلى الساعة كثيرًا.",

  "Final words": "كلمة أخيرة",
  "Your first contest is the start of a long road. Do not worry about your rank. Aim to solve one problem, enjoy the day, and learn something new. Then do it again next time, a little better.": "مسابقتك الأولى بداية طريق طويل، فلا تقلق بشأن ترتيبك. اجعل هدفك حل مسألة واحدة، والاستمتاع باليوم، وتعلّم شيء جديد. ثم أعِد ذلك في المرة القادمة بشكل أفضل قليلًا.",
  "Join our next ICPC Sinai contest, bring your friends, and try. You will be surprised by how much you can do.": "شارك في مسابقة ICPC سيناء القادمة، وأحضر أصدقاءك، وجرّب. ستُفاجأ بما تستطيع فعله."
});

/* ===== ترجمة مقال: Learning with AI ===== */
Object.assign(AR, {
  "Learning with AI: how to use it to learn faster, not less":
    "التعلم بالذكاء الاصطناعي: كيف تستخدمه لتتعلم أسرع، لا أقل",

  "Mohamed Reda · Batch 250 · 6 min read":
    "محمد رضا · دفعة 250 · قراءة 6 دقائق",

  "AI tools like ChatGPT and Claude can help you learn faster, but only if you use them to understand, not to copy. Here is a practical way to use AI as a study partner for programming, and the common mistakes to avoid.":
    "أدوات الذكاء الاصطناعي مثل ChatGPT وClaude يمكن أن تساعدك على التعلم أسرع، لكن فقط إذا استخدمتها لتفهم لا لتنسخ. إليك طريقة عملية لاستخدام الذكاء الاصطناعي كشريك في مذاكرة البرمجة، والأخطاء الشائعة التي يجب تجنبها.",

  "What can AI do for a student?":
    "ماذا يمكن أن يفعل الذكاء الاصطناعي للطالب؟",

  "AI is like a teacher who is awake at three in the morning and never gets tired of your questions. It can explain a hard idea in simple words, show you an example, and tell you why your code does not work. For a student, this is a big help. You do not need to wait for tomorrow's lecture to understand one small thing.":
    "الذكاء الاصطناعي مثل معلم مستيقظ في الثالثة صباحًا ولا يتعب من أسئلتك. يستطيع أن يشرح فكرة صعبة بكلمات بسيطة، ويعطيك مثالًا، ويخبرك لماذا لا يعمل كودك. وهذا عون كبير للطالب؛ فلن تحتاج إلى انتظار محاضرة الغد لفهم شيء صغير.",

  /* الفقرة اللي فيها <strong> */
  "But AI is also a tool that can make you lazy. If you ask it to write all your homework, you finish fast, but you learn nothing. Later, in the exam or in the interview, there is no AI next to you. So the main rule is simple:":
    "لكن الذكاء الاصطناعي أداة قد تجعلك كسولًا أيضًا. إن طلبت منه كتابة كل واجباتك فستنتهي بسرعة لكنك لن تتعلم شيئًا، وفي الامتحان أو المقابلة لن يكون بجانبك. لذا القاعدة الأساسية بسيطة:",

  "use AI to learn, not to skip learning":
    "استخدمه لتتعلم، لا لتتخطى التعلم",

  "The big difference: a teacher or an answer machine":
    "الفرق الكبير: معلم أم آلة إجابات؟",

  "There are two ways to use AI.":
    "هناك طريقتان لاستخدام الذكاء الاصطناعي.",

  "Answer machine:":
    "آلة إجابات:",

  "you paste the question, copy the answer, and move on. You get a result, but your brain did no work.":
    "تلصق السؤال، وتنسخ الإجابة، وتمضي. تحصل على نتيجة لكن عقلك لم يعمل.",

  "Teacher:":
    "معلم:",

  "you try first, ask for help when you are stuck, and make sure you understand the answer. Your brain does the work, and AI guides it.":
    "تحاول أولًا، وتطلب المساعدة عند التعثر، وتتأكد من فهم الإجابة. عقلك يعمل والذكاء الاصطناعي يوجهه.",

  "Always choose the second way. It is slower at the start, but it makes you much stronger.":
    "اختر الطريقة الثانية دائمًا، فهي أبطأ في البداية لكنها تجعلك أقوى بكثير.",

  "Five good ways to use AI when you learn programming":
    "خمس طرق جيدة لاستخدام الذكاء الاصطناعي عند تعلم البرمجة",

  "1. Ask it to explain code.":
    "1. اطلب شرح الكود.",

  "Paste a short piece of code and ask: \"Explain this code line by line, in simple English.\" This is great when you read code that you do not understand.":
    "الصق قطعة كود قصيرة واطلب: «اشرح هذا الكود سطرًا سطرًا بلغة بسيطة». هذا رائع عندما تقرأ كودًا لا تفهمه.",

  "2. Ask for a hint, not the full solution.":
    "2. اطلب تلميحًا لا الحل الكامل.",

  "When you are stuck on a problem, write: \"Give me a small hint, but do not give me the full code.\" Then try again. If you are still stuck, ask for a bigger hint.":
    "عند التعثر في مسألة اكتب: «أعطني تلميحًا صغيرًا دون الكود الكامل». ثم حاول مرة أخرى، وإن ظللت متعثرًا فاطلب تلميحًا أكبر.",

  "3. Find bugs.":
    "3. ابحث عن الأخطاء.",

  "Send your code and the error message, and ask: \"Why do I get this error?\" Read the explanation and fix the mistake yourself. You will start to recognize the same mistakes next time.":
    "أرسل الكود ورسالة الخطأ واطلب: «لماذا يظهر هذا الخطأ؟» اقرأ الشرح وأصلح الخطأ بنفسك، وستتعرف على الأخطاء نفسها في المرة القادمة.",

  "4. Make practice questions.":
    "4. اطلب أسئلة تدريبية.",

  "Ask: \"Give me five easy questions about loops, with answers hidden.\" Solve them, then ask AI to check your answers. It is like having an unlimited exam bank.":
    "اطلب: «أعطني خمسة أسئلة سهلة عن الحلقات التكرارية دون إظهار الإجابات». حلها ثم اطلب من الذكاء الاصطناعي تصحيحها، وكأن لديك بنك امتحانات بلا حدود.",

  "5. Review your code.":
    "5. راجع كودك.",

  "After your code works, ask: \"How can I make this cleaner?\" You will learn better names, shorter code and good habits.":
    "بعد أن يعمل كودك اسأل: «كيف أجعله أنظف؟» وستتعلم أسماء أفضل وكودًا أقصر وعادات جيدة.",

  "How to write a good question":
    "كيف تكتب سؤالًا جيدًا",

  "The answer is only as good as the question. A weak question is: \"Fix my code.\" A strong question gives details:":
    "جودة الإجابة على قدر جودة السؤال. السؤال الضعيف: «صلّح لي الكود». أما السؤال القوي فيعطي تفاصيل:",

  "What you want the program to do.":
    "ما تريد أن يفعله البرنامج.",

  "What it does now.":
    "ما يفعله الآن.",

  "The exact error message.":
    "رسالة الخطأ كما هي.",

  "What you already tried.":
    "ما جربته بالفعل.",

  "For example: \"I am learning Python. My program should print the biggest number in a list, but it prints the first number. Here is my code. Can you explain the mistake without writing the full solution?\" This kind of question gives you a useful answer and teaches you something.":
    "مثلًا: «أتعلم Python، وبرنامجي يفترض أن يطبع أكبر رقم في قائمة لكنه يطبع الرقم الأول. هذا كودي، هل تشرح لي الخطأ دون كتابة الحل الكامل؟» هذا النوع من الأسئلة يعطيك إجابة مفيدة ويعلمك شيئًا.",

  "AI can be wrong":
    "الذكاء الاصطناعي قد يخطئ",

  "This is very important. AI sounds confident even when it is wrong. It can invent a function that does not exist, or give code that looks fine but has a bug. So never trust it blindly. Always check:":
    "هذا مهم جدًا. يتحدث الذكاء الاصطناعي بثقة حتى عندما يخطئ؛ فقد يختلق دالة غير موجودة أو يعطي كودًا يبدو سليمًا وفيه خطأ. فلا تثق به دون تحقق، وتحقق دائمًا من:",

  "Run the code.":
    "تشغيل الكود.",

  "Does it really work?":
    "هل يعمل فعلًا؟",

  "Test it":
    "اختبره",

  "with small and big inputs.":
    "بمدخلات صغيرة وكبيرة.",

  "Read the official documentation":
    "اقرأ الوثائق الرسمية",

  "for anything you are not sure about.":
    "لأي شيء غير متأكد منه.",

  "Ask a teacher or a friend":
    "اسأل معلمًا أو صديقًا",

  "when something feels strange.":
    "عندما يبدو شيء غريبًا.",

  "If AI and the documentation disagree, believe the documentation.":
    "إذا اختلف الذكاء الاصطناعي مع الوثائق فصدّق الوثائق.",

  "Examples of good prompts":
    "أمثلة لطلبات جيدة",

  "Here are three prompts you can copy and change for your own topic:":
    "ثلاثة طلبات يمكنك نسخها وتعديلها لموضوعك:",

  "Explain recursion like I am a beginner, with one small example in Python.":
    "اشرح التكرار (recursion) كما لو كنت مبتدئًا، مع مثال صغير بـ Python.",

  "Here is my code and the error. Give me a hint, not the full answer.":
    "هذا كودي والخطأ، أعطني تلميحًا لا الإجابة الكاملة.",

  "Ask me five questions about arrays, one at a time, and tell me if I am right.":
    "اسألني خمسة أسئلة عن المصفوفات واحدًا تلو الآخر، وأخبرني إن كانت إجابتي صحيحة.",

  "Notice how each prompt asks AI to help you think. The last one is a great way to practice, because AI becomes your examiner and you must give the answers.":
    "لاحظ أن كل طلب يجعل الذكاء الاصطناعي يساعدك على التفكير. والأخير وسيلة تدريب رائعة، فالذكاء الاصطناعي يصبح ممتحنك وعليك أنت الإجابة.",

  "Be careful with your data":
    "احترس ببياناتك",

  "Do not paste passwords, personal information or private project files into AI tools. Anything you send may be stored. Use fake data in your examples, and remove secret keys from your code before you share it.":
    "لا تلصق كلمات المرور أو المعلومات الشخصية أو ملفات المشروعات الخاصة في أدوات الذكاء الاصطناعي، فأي شيء ترسله قد يُخزن. استخدم بيانات وهمية في أمثلتك، واحذف المفاتيح السرية من كودك قبل مشاركته.",

  "AI, exams and honesty":
    "الذكاء الاصطناعي والامتحانات والأمانة",

  "Your university has rules about using AI in assignments and exams. Read them and follow them. Using AI when it is not allowed is cheating, and it is easy to catch. Even when AI is allowed, be honest. Understand every line you submit, because your teacher may ask you to explain it.":
    "لجامعتك قواعد بشأن استخدام الذكاء الاصطناعي في الواجبات والامتحانات، فاقرأها واتبعها. استخدامه حيث لا يُسمح غش، ومن السهل كشفه. وحتى حين يُسمح به كن أمينًا وافهم كل سطر تقدمه، فقد يطلب منك معلمك شرحه.",

  "A simple study routine with AI":
    "روتين مذاكرة بسيط مع الذكاء الاصطناعي",

  "Try first.":
    "حاول أولًا.",

  "Spend at least 20 minutes on the problem alone.":
    "اقضِ 20 دقيقة على الأقل مع المسألة وحدك.",

  "Ask for a hint.":
    "اطلب تلميحًا.",

  "Use AI only when you are really stuck.":
    "استخدم الذكاء الاصطناعي فقط عند التعثر الحقيقي.",

  "Solve it yourself.":
    "حلها بنفسك.",

  "Write the final code with your own hands.":
    "اكتب الكود النهائي بيدك.",

  "Explain it back.":
    "اشرحه مجددًا.",

  "Tell AI, in your own words, how your solution works, and ask if it is correct.":
    "أخبر الذكاء الاصطناعي بكلماتك كيف يعمل حلك، واسأله إن كان صحيحًا.",

  "Repeat tomorrow.":
    "أعِد غدًا.",

  "Solve the same problem again without help.":
    "أعد حل المسألة نفسها دون مساعدة.",

  "This routine takes a little more time, but you will remember what you learned.":
    "هذا الروتين يستهلك وقتًا أطول قليلًا لكنك ستتذكر ما تعلمته.",

  "AI and your future job":
    "الذكاء الاصطناعي ووظيفتك المستقبلية",

  "Many companies now use AI at work, so knowing how to use it is a useful skill. But companies still need people who understand the basics. Someone has to check the AI's work, find its mistakes, and decide what to build. If you only know how to copy answers, you are easy to replace. If you understand the ideas, AI makes you faster and more valuable.":
    "تستخدم شركات كثيرة الآن الذكاء الاصطناعي في العمل، فمعرفة استخدامه مهارة مفيدة. لكن الشركات ما زالت تحتاج من يفهم الأساسيات؛ فمن يتحقق من عمل الذكاء الاصطناعي ويكتشف أخطاءه ويقرر ما يُبنى. إن كنت تعرف نسخ الإجابات فقط فأنت سهل الاستبدال، أما إن فهمت الأفكار فسيجعلك الذكاء الاصطناعي أسرع وأكثر قيمة.",

  "Final words":
    "كلمة أخيرة",

  "AI is one of the best study tools we have ever had. Treat it like a smart friend who helps you think, not like a machine that thinks for you. Try first, ask good questions, check the answers and stay honest. If you do this, you will learn faster, and you will learn more.":
    "الذكاء الاصطناعي من أفضل أدوات المذاكرة التي عرفناها. تعامل معه كصديق ذكي يساعدك على التفكير لا كآلة تفكر عنك. حاول أولًا، واسأل أسئلة جيدة، وتحقّق من الإجابات، وكن أمينًا. إن فعلت ذلك ستتعلم أسرع وستتعلم أكثر.",

  "Mohamed Reda":
    "محمد رضا",

  "Batch 250":
    "دفعة 250"
});

/* ===== ترجمة مقال: From student to junior developer ===== */
Object.assign(AR, {
  "From student to junior developer: your first-year roadmap":
    "من طالب إلى مطور مبتدئ: خارطة طريق عامك الأول",

  "Ahmed Mohamed Abdlehady · Teaching Assistant · 6 min read":
    "أحمد محمد عبد الهادي · معيد · قراءة 6 دقائق",

  "The first year after graduation shapes your whole career. From projects and internships to your CV and GitHub profile, here is a simple roadmap that takes you from student to junior developer.":
    "السنة الأولى بعد التخرج تشكّل مسارك المهني كله. من المشروعات والتدريب إلى سيرتك الذاتية وحسابك على GitHub، إليك خارطة طريق بسيطة تنقلك من طالب إلى مطور مبتدئ.",

  "The goal": "الهدف",

  "A junior developer is not someone who knows everything. A junior developer is someone who can learn fast, write simple working code, work with a team and finish tasks. Companies know that juniors are new. What they want to see is a good attitude and proof that you can build things.":
    "المطور المبتدئ ليس شخصًا يعرف كل شيء، بل شخصًا يتعلم بسرعة ويكتب كودًا بسيطًا يعمل ويعمل مع فريق وينهي المهام. تعرف الشركات أن المبتدئين جدد، وما تريد رؤيته هو سلوك جيد ودليل على قدرتك على البناء.",

  "The good news: you can prepare for this while you are still a student. Here is a plan you can follow.":
    "والخبر السار أنك تستطيع الاستعداد لذلك وأنت ما زلت طالبًا، وإليك خطة يمكنك اتباعها.",

  "Step 1: Pick a direction": "الخطوة 1: اختر اتجاهًا",

  "IT is a very big field. You cannot learn everything, so choose one direction to start. Some common ones are:":
    "تكنولوجيا المعلومات مجال واسع جدًا، ولا تستطيع تعلم كل شيء، فاختر اتجاهًا واحدًا للبداية. ومن الشائع:",

  "Web development:": "تطوير الويب:",
  "building websites and web apps.": "بناء المواقع وتطبيقات الويب.",

  "Mobile development:": "تطوير الموبايل:",
  "apps for Android and iPhone.": "تطبيقات Android وiPhone.",

  "Data and AI:": "البيانات والذكاء الاصطناعي:",
  "working with data and building smart systems.": "العمل مع البيانات وبناء أنظمة ذكية.",

  "Networks and security:": "الشبكات والأمن:",
  "keeping systems connected and safe.": "إبقاء الأنظمة متصلة وآمنة.",

  "Software testing:": "اختبار البرمجيات:",
  "making sure programs work well.": "التأكد من أن البرامج تعمل جيدًا.",

  "You are not locked in forever. Many people change direction later. But choosing one now lets you go deep instead of staying on the surface. If you are not sure, try a small project in two directions and see which one you enjoy.":
    "لست محبوسًا في اتجاه للأبد، فكثيرون يغيّرونه لاحقًا. لكن اختيار اتجاه الآن يتيح لك التعمق بدل البقاء على السطح. وإن لم تكن متأكدًا فجرّب مشروعًا صغيرًا في اتجاهين وانظر أيهما تستمتع به.",

  "Step 2: Learn the basics very well": "الخطوة 2: تعلّم الأساسيات جيدًا",

  "Strong basics are worth more than a long list of tools. Make sure you are comfortable with:":
    "الأساسيات القوية أغلى من قائمة طويلة من الأدوات، فتأكد من راحتك مع:",

  "One programming language, like Python, Java, JavaScript or C++.":
    "لغة برمجة واحدة، مثل Python أو Java أو JavaScript أو C++.",

  "Data structures and algorithms. These are the heart of interviews.":
    "هياكل البيانات والخوارزميات، فهي قلب المقابلات.",

  "Databases and SQL.": "قواعد البيانات وSQL.",
  "Git and GitHub, to save and share your code.": "Git وGitHub لحفظ كودك ومشاركته.",
  "How the internet works at a basic level.": "كيف يعمل الإنترنت بمستوى أساسي.",

  "Use your university courses as a base, and practice outside the lectures. Courses give you the theory, and practice makes it real.":
    "استخدم مقررات جامعتك كأساس، وتدرّب خارج المحاضرات، فالمقررات تعطيك النظرية والتدريب يحولها إلى واقع.",

  "Step 3: Build real projects": "الخطوة 3: ابنِ مشروعات حقيقية",

  "Projects are your proof. A CV that says \"I know Python\" is weak. A project you can show is strong. Aim for three good projects in your first year:":
    "المشروعات هي دليلك. سيرة تقول «أعرف Python» ضعيفة، أما مشروع تستطيع عرضه فقوي. اجعل هدفك ثلاثة مشروعات جيدة في عامك الأول:",

  "A small project": "مشروع صغير",
  "you finish in a week, like a calculator or a to-do app.":
    "تنهيه في أسبوع، مثل آلة حاسبة أو تطبيق للمهام.",

  "A medium project": "مشروع متوسط",
  "with a database, like a student portal or a library system.":
    "بقاعدة بيانات، مثل بوابة طلاب أو نظام مكتبة.",

  "A team project": "مشروع فريق",
  "where you work with others, like a website for a student family.":
    "تعمل فيه مع آخرين، مثل موقع لأسرة طلابية.",

  "Finish your projects. A finished simple project is better than ten half done big ones. Write a short description for each one: what it does, what tools you used, and what you learned.":
    "أنهِ مشروعاتك، فمشروع بسيط مكتمل أفضل من عشرة كبيرة نصف مكتملة. واكتب لكل مشروع وصفًا قصيرًا: ماذا يفعل، وأي أدوات استخدمت، وماذا تعلمت.",

  "Step 4: Use GitHub": "الخطوة 4: استخدم GitHub",

  "GitHub is your online portfolio. Put your projects there, with a clear name and a short README file that explains the project. Commit your code often. Recruiters really do open GitHub profiles, and a clean one with regular activity makes a good impression.":
    "GitHub هو معرض أعمالك على الإنترنت. ضع مشروعاتك فيه باسم واضح وملف README قصير يشرح المشروع، وثبّت الكود كثيرًا. فمسؤولو التوظيف يفتحون حسابات GitHub فعلًا، والحساب النظيف ذو النشاط المنتظم يترك انطباعًا جيدًا.",

  "Step 5: Write a simple CV": "الخطوة 5: اكتب سيرة ذاتية بسيطة",

  "Your CV should be one page, clean and easy to read. Include:":
    "سيرتك يجب أن تكون صفحة واحدة نظيفة سهلة القراءة، وتشمل:",

  "Your name, email, phone and links to GitHub and LinkedIn.":
    "اسمك وبريدك وهاتفك وروابط GitHub وLinkedIn.",

  "A short line about what you want to do.": "سطرًا قصيرًا عما تريد عمله.",
  "Your education and your best courses.": "تعليمك وأفضل مقرراتك.",
  "Your projects, with one or two lines each.": "مشروعاتك بسطر أو سطرين لكل منها.",
  "Skills, activities and competitions, like ICPC.": "المهارات والأنشطة والمسابقات مثل ICPC.",
  "Languages, including your English level.": "اللغات بما فيها مستوى الإنجليزية.",

  "Do not write things you cannot explain. In an interview, they will ask about every line.":
    "لا تكتب ما لا تستطيع شرحه، ففي المقابلة سيسألون عن كل سطر.",

  "Step 6: Get experience": "الخطوة 6: اكتسب خبرة",

  "Experience can come in different ways. Look for summer training and internships, even unpaid ones at the start. Join hackathons and contests. Join student families and help to build their projects. Do small freelance jobs, like making a simple website for a shop. All of this shows that you can work with real people and real deadlines.":
    "تأتي الخبرة بطرق مختلفة: ابحث عن تدريب صيفي وفرص تدريب، حتى غير المدفوعة في البداية، وشارك في الهاكاثونات والمسابقات، وانضم للأسر الطلابية وساعد في مشروعاتها، ونفّذ أعمالًا حرة صغيرة مثل موقع بسيط لمتجر. كل ذلك يثبت أنك تعمل مع أشخاص حقيقيين ومواعيد حقيقية.",

  "Step 7: Improve your soft skills": "الخطوة 7: طوّر مهاراتك الشخصية",

  "Technical skills get you the interview. Soft skills get you the job. Work on these:":
    "المهارات التقنية تدخلك المقابلة، والمهارات الشخصية تمنحك الوظيفة، فاعمل على:",

  "English.": "الإنجليزية.",
  "Read documentation, watch tutorials and practice speaking.":
    "اقرأ الوثائق وشاهد الشروحات وتدرّب على التحدث.",

  "Communication.": "التواصل.",
  "Explain your ideas in a simple way.": "اشرح أفكارك بطريقة بسيطة.",

  "Teamwork.": "العمل الجماعي.",
  "Listen, share the work and help others.": "استمع وشارك العمل وساعد الآخرين.",

  "Time management.": "إدارة الوقت.",
  "Finish tasks on time and ask for help early.": "أنهِ المهام في مواعيدها واطلب المساعدة مبكرًا.",

  "Step 8: Prepare for interviews": "الخطوة 8: استعد للمقابلات",

  "Most interviews have two parts. The first is technical: simple coding problems and questions about your projects. Practice on sites like LeetCode and HackerRank. The second is personal: why do you want this job, and how do you work with others? Practice your answers out loud, even in front of a mirror.":
    "معظم المقابلات جزءان: الأول تقني يشمل مسائل برمجة بسيطة وأسئلة عن مشروعاتك، فتدرّب على مواقع مثل LeetCode وHackerRank. والثاني شخصي: لماذا تريد هذه الوظيفة وكيف تعمل مع الآخرين؟ تدرّب على إجاباتك بصوت عالٍ ولو أمام المرآة.",

  "If you do not know an answer, say so honestly and explain how you would try to find it. Interviewers like people who think clearly more than people who pretend.":
    "إن لم تعرف إجابة فقل ذلك بصدق واشرح كيف ستحاول إيجادها. فالمحاورون يفضلون من يفكر بوضوح على من يتظاهر.",

  "Do not forget LinkedIn": "لا تنسَ LinkedIn",

  "LinkedIn is where many recruiters look for new people. Add a clear photo, a short summary, your projects and your skills. Connect with your teachers, your classmates and people who work in companies you like. Share what you build, even small things, and write a short post when you finish a project or a contest. You do not need to be famous. You only need to be visible, so that the right person can find you when a job opens.":
    "LinkedIn هو المكان الذي يبحث فيه كثير من مسؤولي التوظيف عن وجوه جديدة. أضف صورة واضحة ونبذة قصيرة ومشروعاتك ومهاراتك، وتواصل مع معلميك وزملائك ومن يعملون في شركات تحبها. وشارك ما تبنيه ولو كان صغيرًا، واكتب منشورًا قصيرًا عند إتمام مشروع أو مسابقة. لا تحتاج إلى الشهرة، بل إلى الظهور فقط ليتمكن الشخص المناسب من إيجادك عند فتح وظيفة.",

  "A 12 month plan": "خطة 12 شهرًا",

  "Months 1 to 3:": "الشهور 1 إلى 3:",
  "choose a direction, learn one language well, and open your GitHub account.":
    "اختر اتجاهًا وتعلّم لغة واحدة جيدًا وافتح حسابك على GitHub.",

  "Months 4 to 6:": "الشهور 4 إلى 6:",
  "build two projects, practice problem solving, and write your CV.":
    "ابنِ مشروعين وتدرّب على حل المسائل واكتب سيرتك الذاتية.",

  "Months 7 to 9:": "الشهور 7 إلى 9:",
  "apply for training, join a team project and a contest, and update your LinkedIn.":
    "قدّم على التدريب وشارك في مشروع فريق ومسابقة وحدّث LinkedIn.",

  "Months 10 to 12:": "الشهور 10 إلى 12:",
  "apply for jobs, practice interviews, and keep improving your projects.":
    "قدّم على الوظائف وتدرّب على المقابلات وواصل تحسين مشروعاتك.",

  "Remember that this plan is a guide, not a strict rule. Some months you will move fast, and some months you will be busy with exams. That is fine. What matters is that you keep moving and do not stop for a long time.":
    "تذكّر أن هذه الخطة دليل لا قانون صارم. في بعض الشهور ستتقدم بسرعة وفي بعضها ستنشغل بالامتحانات، ولا بأس بذلك. المهم أن تستمر ولا تتوقف طويلًا.",

  "Common mistakes": "أخطاء شائعة",

  "Waiting until graduation to start.": "الانتظار حتى التخرج للبدء.",
  "Start now, in your first or second year.": "ابدأ الآن في سنتك الأولى أو الثانية.",

  "Learning only theory.": "تعلّم النظرية فقط.",
  "Build something with every new idea.": "ابنِ شيئًا مع كل فكرة جديدة.",

  "Collecting certificates only.": "جمع الشهادات فقط.",
  "Projects count more.": "المشروعات أهم.",

  "Giving up after rejection.": "الاستسلام بعد الرفض.",
  "Almost everybody gets rejected a few times. Learn from it and continue.":
    "الجميع تقريبًا يُرفضون مرات قليلة، فتعلّم من ذلك واستمر.",

  "Final words": "كلمة أخيرة",

  "Nobody becomes a developer in one day. It is many small steps, repeated for months. Pick a direction, build projects, share your work and keep learning. In one year, you will look back and be surprised how far you came. Start today, even with one small step.":
    "لا يصبح أحد مطورًا في يوم واحد، بل هي خطوات صغيرة كثيرة تتكرر لأشهر. اختر اتجاهًا وابنِ مشروعات وشارك عملك وواصل التعلم، وبعد عام ستنظر للخلف وتُدهش من مدى تقدمك. ابدأ اليوم ولو بخطوة صغيرة.",

  "Ahmed Mohamed Abdlehady": "أحمد محمد عبد الهادي"
});

/* ===== ترجمة مقال: How I built this website with HTML and CSS ===== */
Object.assign(AR, {
  "How I built this website with HTML and CSS":
    "كيف بنيت هذا الموقع باستخدام HTML وCSS",

  "IT Stack Team · Batch 240 · 6 min read":
    "فريق IT Stack · دفعة 240 · قراءة 6 دقائق",

  "This is the story of how our team built the IT Stack website using only HTML and CSS. We start with the idea, design the pages, build the layout, and connect everything together, with the mistakes we made along the way.":
    "هذه قصة بناء فريقنا لموقع IT Stack باستخدام HTML وCSS فقط. نبدأ بالفكرة ونصمم الصفحات ونبني التخطيط ونربط كل شيء ببعضه، مع الأخطاء التي وقعنا فيها في الطريق.",

  "The idea": "الفكرة",

  /* الجملة فيها <strong>IT Stack</strong> فمقسومة لـ 3 أجزاء */
  "Our faculty did not have a place for its news, events and student stories in one nice page. So we decided to build one:":
    "لم يكن لكلية أخبارنا وفعالياتنا وقصص طلابنا مكان واحد يجمعها في صفحة أنيقة، فقررنا بناء واحد:",

  "IT Stack":
    "IT Stack",

  ". We are a small team of four students. We did not use a framework or a big tool. We used only HTML and CSS. In this article, we explain how we did it, so you can build your own website too.":
    ". نحن فريق صغير من أربع طالبات، ولم نستخدم إطار عمل ولا أداة كبيرة، بل HTML وCSS فقط. ونشرح في هذا المقال كيف فعلنا ذلك لتبني موقعك أنت أيضًا.",

  "First: what are HTML and CSS?":
    "أولًا: ما هما HTML وCSS؟",

  "HTML is the structure of a page. It says: this is a title, this is a paragraph, this is an image, this is a link. CSS is the style. It says: this title is blue, this card has round corners, this menu is at the top. You can think of HTML as the body of a house and CSS as the paint and the furniture.":
    "HTML هو هيكل الصفحة؛ يقول: هذا عنوان، وهذه فقرة، وهذه صورة، وهذا رابط. أما CSS فهو التنسيق؛ يقول: هذا العنوان أزرق، وهذه البطاقة بحواف دائرية، وهذه القائمة في الأعلى. فكّر في HTML كجسم البيت وCSS كالطلاء والأثاث.",

  "Step 1: Plan the pages":
    "الخطوة 1: خطّط للصفحات",

  "Before writing any code, we sat together and decided what the website needs. We chose five main pages:":
    "قبل كتابة أي كود جلسنا معًا وقررنا ما يحتاجه الموقع، واخترنا خمس صفحات رئيسية:",

  "Home:": "الرئيسية:",
  "the first page people see.": "أول صفحة يراها الزائر.",

  "Latest News:": "آخر الأخبار:",
  "announcements and updates from the faculty.": "إعلانات ومستجدات الكلية.",

  "Tech Corner:": "ركن التقنية:",
  "articles written by students and teachers.": "مقالات يكتبها الطلاب والأساتذة.",

  "Events and Achievements:": "الفعاليات والإنجازات:",
  "what happened and what we won.": "ما حدث وما فزنا به.",

  "Get in Touch:": "تواصل معنا:",
  "questions and a message form.": "الأسئلة ونموذج رسالة.",

  "Planning on paper saved us a lot of time. We always knew what each person was building.":
    "التخطيط على الورق وفّر علينا وقتًا كثيرًا؛ فكنّا نعرف دائمًا ما يبنيه كل فرد.",

  "Step 2: Organize the files":
    "الخطوة 2: نظّم الملفات",

  /* فيها <code>images</code> */
  "We put all the pages in one folder and all the pictures in a folder called":
    "وضعنا كل الصفحات في فولدر واحد وكل الصور في فولدر اسمه",

  "images": "images",

  ". Each page has its own CSS file. A simple structure like this keeps the project clean.":
    ". لكل صفحة ملف CSS خاص بها، فهذا الهيكل البسيط يُبقي المشروع نظيفًا.",

  "We learned some small rules the hard way:":
    "تعلّمنا بعض القواعد الصغيرة بالتجربة:",

  "Use small letters and dashes in file names, like":
    "استخدم حروفًا صغيرة وشرطات في أسماء الملفات مثل",

  "tech-corner.html": "tech-corner.html",

  ". Avoid spaces.": ". وتجنب المسافات.",

  "Use a forward slash in paths:":
    "استخدم الشرطة المائلة العادية في المسارات:",

  "images/photo.jpg": "images/photo.jpg",

  ". A backslash works only on Windows.":
    ". فالشرطة العكسية تعمل على ويندوز فقط.",

  "Names are case sensitive on most servers.":
    "الأسماء حساسة لحالة الحروف على معظم السيرفرات.",

  "News.html": "News.html",
  "news.html": "news.html",

  "and": "و",

  "are different files online.":
    "ملفان مختلفان على الإنترنت.",

  "The home page must be called":
    "يجب أن تُسمى الصفحة الرئيسية",

  "index.html": "index.html",

  ".": ".",

  "Step 3: Build the structure with HTML":
    "الخطوة 3: ابنِ الهيكل باستخدام HTML",

  "Every page has the same main parts: a navigation bar at the top, a header with a big title, the main content, and a footer at the bottom. We used the correct tags for each part:":
    "لكل صفحة الأجزاء الرئيسية نفسها: شريط تنقل في الأعلى، وترويسة بعنوان كبير، ومحتوى رئيسي، وتذييل في الأسفل. واستخدمنا الوسوم الصحيحة لكل جزء:",

  "nav": "nav",
  "header": "header",
  "main": "main",
  "section": "section",
  "article": "article",
  "footer": "footer",

  ". These tags help search engines and screen readers understand the page. They are also easier to read than a lot of plain":
    ". تساعد هذه الوسوم محركات البحث وقارئات الشاشة على فهم الصفحة، وهي أسهل قراءة من كثير من وسوم",

  "div": "div",

  "tags.": "العادية.",

  "To connect the pages, we used links in the navigation bar. A link is only one line:":
    "ولربط الصفحات استخدمنا روابط في شريط التنقل. والرابط سطر واحد فقط:",

  "<a href=\"tech-corner.html\">Tech Corner</a>":
    "<a href=\"tech-corner.html\">Tech Corner</a>",

  ". The same bar is in every page, so the visitor can move anywhere.":
    ". والشريط نفسه موجود في كل صفحة، فيستطيع الزائر الانتقال إلى أي مكان.",

  "Step 4: Choose the colors":
    "الخطوة 4: اختر الألوان",

  "We picked the colors of Sinai University: a deep blue and a golden yellow. In CSS, we saved them as variables at the top of the file. A variable looks like this:":
    "اخترنا ألوان جامعة سيناء: أزرق غامق وأصفر ذهبي. وفي CSS حفظناها كمتغيرات في أعلى الملف. والمتغير يبدو هكذا:",

  "--navy: #0b3d91;": "--navy: #0b3d91;",

  ". Then we use it everywhere with":
    ". ثم نستخدمه في كل مكان بـ",

  "var(--navy)": "var(--navy)",

  "This is very useful. If we want to change the blue one day, we change one line, and the whole website changes.":
    "وهذا مفيد جدًا؛ فإذا أردنا تغيير الأزرق يومًا، نغيّر سطرًا واحدًا فيتغير الموقع كله.",

  "Step 5: Make the layout with Flexbox and Grid":
    "الخطوة 5: ابنِ التخطيط باستخدام Flexbox وGrid",

  "Layout means putting things in the right place. Two CSS tools helped us most:":
    "التخطيط يعني وضع الأشياء في مكانها الصحيح، وقد ساعدتنا أداتان من CSS أكثر من غيرهما:",

  "Flexbox": "Flexbox",

  "puts items in a row or a column. We used it for the navigation bar, to keep the logo on the left and the links on the right.":
    "تضع العناصر في صف أو عمود، واستخدمناها في شريط التنقل لإبقاء اللوجو على اليسار والروابط على اليمين.",

  "Grid": "Grid",

  "makes columns and rows. We used it for cards, the footer and the contact section.":
    "تصنع أعمدة وصفوفًا، واستخدمناها في البطاقات والتذييل وقسم التواصل.",

  "Both tools are easy after some practice. Try small examples first, and change the numbers to see what happens.":
    "كلتا الأداتين سهلتان بعد بعض التدريب. جرّب أمثلة صغيرة أولًا وعدّل الأرقام لترى ما يحدث.",

  "Step 6: Make it work on phones":
    "الخطوة 6: اجعله يعمل على الهواتف",

  "Most students open websites on their phones. So we added a few rules called media queries. A media query says: if the screen is smaller than a certain size, change the style. For example, on a phone, the two columns become one column, and the menu can slide sideways.":
    "يفتح معظم الطلاب المواقع على هواتفهم، لذا أضفنا قواعد تُسمى الاستعلامات الإعلامية، تقول: إن كانت الشاشة أصغر من حجم معين فغيّر التنسيق. فمثلًا على الهاتف يصبح العمودان عمودًا واحدًا، ويمكن أن تنزلق القائمة جانبيًا.",

  "We also added this line in the head of every page, which is very important:":
    "وأضفنا كذلك هذا السطر في رأس كل صفحة، وهو مهم جدًا:",

  "<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">":
    "<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">",

  ". Without it, phones show a tiny copy of the desktop page.":
    ". فبدونه تعرض الهواتف نسخة صغيرة من صفحة الحاسوب.",

  "Step 7: Add small details":
    "الخطوة 7: أضف تفاصيل صغيرة",

  "Small details make a website feel professional. We added:":
    "التفاصيل الصغيرة تجعل الموقع يبدو احترافيًا، وقد أضفنا:",

  "A hover effect on cards that lifts them a little.":
    "تأثير مرور على البطاقات يرفعها قليلًا.",

  "A gold line under the active menu link.":
    "خطًا ذهبيًا تحت رابط القائمة النشط.",

  "Smooth opening for the questions in the help page. We used the":
    "فتحًا سلسًا للأسئلة في صفحة المساعدة، واستخدمنا وسمي",

  "details": "details",
  "summary": "summary",

  "tags, which need no JavaScript.":
    "اللذين لا يحتاجان إلى JavaScript.",

  "A form with a clear style and a message after sending.":
    "نموذجًا بتنسيق واضح ورسالة بعد الإرسال.",

  "Use these details carefully. Too many animations make the page slow and confusing.":
    "استخدم هذه التفاصيل بحرص، فكثرة الحركات تجعل الصفحة بطيئة ومربكة.",

  "The mistakes we made":
    "الأخطاء التي وقعنا فيها",

  "Images that did not show.": "صور لم تظهر.",
  "The reason was always a wrong path or a different file name.":
    "وكان السبب دائمًا مسارًا خاطئًا أو اسم ملف مختلفًا.",

  "Copying the menu to every page.": "نسخ القائمة في كل صفحة.",
  "When we changed one link, we had to change many files. Next time, we will use a tool that shares the menu.":
    "فعند تغيير رابط واحد كان علينا تغيير ملفات كثيرة، وفي المرة القادمة سنستخدم أداة تشارك القائمة.",

  "Colors that were hard to read.": "ألوان يصعب قراءتها.",
  "Gold text on a white background is almost invisible. We test every color for contrast.":
    "فالنص الذهبي على خلفية بيضاء يكاد لا يُرى. نختبر كل لون لتباينه.",

  "Not testing on a phone.": "عدم الاختبار على الهاتف.",
  "A page that looks perfect on a laptop can be broken on a phone.":
    "فالصفحة التي تبدو مثالية على الحاسوب قد تكون معطوبة على الهاتف.",

  "Tips for your first website":
    "نصائح لأول موقع لك",

  "Start small. One page first, then more.": "ابدأ صغيرًا: صفحة واحدة أولًا ثم المزيد.",
  "Look at websites you like and ask: how did they do this?":
    "انظر إلى المواقع التي تحبها واسأل: كيف فعلوا ذلك؟",
  "Use the browser tools. Press F12 to see the HTML and CSS of any page.":
    "استخدم أدوات المتصفح، واضغط F12 لرؤية HTML وCSS لأي صفحة.",
  "Change things and break things. It is the fastest way to learn.":
    "غيّر الأشياء واكسرها، فهذه أسرع طريقة للتعلم.",
  "Work as a team and use Git, so you do not overwrite each other's work.":
    "اعملوا كفريق واستخدموا Git حتى لا تطمسوا عمل بعضكم.",

  "What is next?": "ما التالي؟",

  "Our website works, but it is only the start. We want to add a search box, more pages for the departments, and a nicer way to publish news. For that, we will learn JavaScript and maybe a small backend.":
    "موقعنا يعمل، لكنها البداية فقط. نريد إضافة مربع بحث وصفحات أكثر للأقسام وطريقة أجمل لنشر الأخبار، ولذلك سنتعلم JavaScript وربما خادمًا صغيرًا.",

  "If you are thinking about building your first website, do it. You only need a text editor, a browser and some patience. Start with a simple page that says your name, and grow it step by step. This is how we started too.":
    "إن كنت تفكر في بناء أول موقع لك فافعله، فأنت تحتاج فقط إلى محرر نصوص ومتصفح وبعض الصبر. ابدأ بصفحة بسيطة تحمل اسمك وكبّرها خطوة بخطوة، فهكذا بدأنا نحن أيضًا.",

  "IT Stack Team": "فريق IT Stack",
  "Batch 240": "دفعة 240"
});

/* ===== ترجمة صفحة Tech Corner ===== */
Object.assign(AR, {
  /* Header */
  "Student Blog": "مدونة الطلاب",
  "Tech Corner": "ركن التقنية",
  "Short, useful articles about programming, AI and careers, written by students and teachers of our faculty. Read, learn, and share your own.":
    "مقالات قصيرة ومفيدة عن البرمجة والذكاء الاصطناعي والمسار المهني، يكتبها طلاب وأساتذة كليتنا. اقرأ وتعلّم وشارك مقالك.",
  "Read articles": "اقرأ المقالات",
  "Write Your Stack": "اكتب مقالك",

  /* Articles section */
  "Latest Articles": "أحدث المقالات",
  "Programming": "البرمجة",
  "Tips": "نصائح",
  "AI": "الذكاء الاصطناعي",
  "Career": "المسار المهني",
  "Other": "أخرى",

  "What is ICPC? A beginner's guide":
    "ما هي مسابقة ICPC؟ دليل المبتدئين",
  "Learn what ICPC is, how a contest works, how teams move from local rounds to the world finals, and why you do not need to be an expert to start.":
    "تعرّف على ICPC وكيف تسير المسابقة، وكيف تتأهل الفرق من الجولات المحلية إلى النهائيات العالمية، ولماذا لا تحتاج أن تكون خبيرًا لتبدأ.",
  "Malak Mahmoud": "ملك محمود",
  "Batch 240": "دفعة 240",
  "6 min read": "قراءة 6 دقائق",

  "How to prepare for your first programming contest":
    "كيف تستعد لأول مسابقة برمجة",
  "A simple step by step plan to get ready for your first contest: what to learn, how to practice, how to work as a team, and what to do on the day.":
    "خطة بسيطة خطوة بخطوة للاستعداد لأول مسابقة: ماذا تتعلم، وكيف تتدرب، وكيف تعمل ضمن فريق، وماذا تفعل يوم المسابقة.",
  "Toqa Badr": "تقى بدر",
  "Batch 230": "دفعة 230",

  "How I built this website with HTML and CSS":
    "كيف بنيت هذا الموقع باستخدام HTML وCSS",
  "The story of how our team built the IT Stack website using only HTML and CSS, with the steps we followed and the mistakes we made.":
    "قصة بناء فريقنا لموقع IT Stack باستخدام HTML وCSS فقط، مع الخطوات التي اتبعناها والأخطاء التي وقعنا فيها.",
  "IT Stack Team": "فريق IT Stack",

  "Learning with AI: how to use it to learn faster, not less":
    "التعلم بالذكاء الاصطناعي: كيف تستخدمه لتتعلم أسرع، لا أقل",
  "Five practical ways to use AI as a study partner for programming, how to ask good questions, and the mistakes you should avoid.":
    "خمس طرق عملية لاستخدام الذكاء الاصطناعي كشريك في مذاكرة البرمجة، وكيف تسأل أسئلة جيدة، والأخطاء التي يجب تجنبها.",
  "Mohamed Reda": "محمد رضا",
  "Batch 250": "دفعة 250",

  "From student to junior developer: your first-year roadmap":
    "من طالب إلى مطور مبتدئ: خارطة طريق عامك الأول",
  "A simple roadmap with projects, GitHub, CV, internships and interviews that takes you from student to junior developer in one year.":
    "خارطة طريق بسيطة تشمل المشروعات وGitHub والسيرة الذاتية والتدريب ومقابلات العمل، تنقلك من طالب إلى مطور مبتدئ في عام واحد.",
  "Ahmed Mohamed Abdulhady": "أحمد محمد عبد الهادي",
  "Teaching Assistant": "معيد",

  /* Write Your Stack */
  "Have something to teach? Share your article with the whole faculty.":
    "لديك ما تعلّمه للآخرين؟ شارك مقالك مع الكلية كلها.",
  "Articles must be between 1000 and 3000 words":
    "طول المقال من 1000 إلى 3000 كلمة",
  "Open to students, teachers and teaching assistants":
    "متاح للطلاب والأساتذة والمعيدين",
  "Your article is reviewed first, then published":
    "يُراجع مقالك أولًا ثم يُنشر",
  "We will contact you by email":
    "سنتواصل معك بالبريد الإلكتروني",

  /* Form labels */
  "Name": "الاسم",
  "Email": "البريد الإلكتروني",
  "Phone number": "رقم الهاتف",
  "(Optional)": "(اختياري)",
  "I am a": "أنا",
  "Select": "اختر",
  "Student": "طالب",
  "Doctor": "دكتور",
  "Batch": "الدفعة",
  "e.g. 260": "مثال: 260",
  "Article type": "نوع المقال",
  "Select type": "اختر النوع",
  "Your article": "مقالك",
  "Write your article here...": "اكتب مقالك هنا...",
  "Attachments": "المرفقات",
  "Remove": "إزالة",
  "Submit Article": "إرسال المقال",

  /* Counter */
  "0 words (required: 1000 to 3000)":
    "0 كلمة (المطلوب: من 1000 إلى 3000)",

  /* Success message */
  "Thank you!": "شكرًا لك!",
  "Your article was received. It will be reviewed first, then published, and we will contact you soon.":
    "استلمنا مقالك. ستتم مراجعته ثم نشره وسنتواصل معك قريبًا.",
  "Not sent yet": "لم يُرسل بعد",
  "This form is not connected to a server yet, so your article and attachments were not sent.":
    "النموذج غير متصل بخادم بعد، لذلك لم يُرسل مقالك ولا مرفقاتك.",
  "This form is not connected to a server yet, so your article was not sent.":
    "النموذج غير متصل بخادم بعد، لذلك لم يُرسل مقالك.",

  /* Word counter messages (dynamic) */
  "Your article must be between 1000 and 3000 words.":
    "يجب أن يكون المقال من 1000 إلى 3000 كلمة."
});

})();
