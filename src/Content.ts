export const story: [string,string][] = [
 ["Our inspiration","Dr. K.K.R drew inspiration from Late Sri Bullaiah, Founder Director, Gowtham Institutions. The values K.K.R stood for, and the vision he had for the student community of Andhra Pradesh, are the driving force that always keeps his team in top gear."],
 ["The Gurukul spirit","The Gurukul system is based on the total trust students have in their teachers. This old but fading system is being revived at Gowtham Concept School. Students are taught to value education and educators, and that respect reflects in their performance, attitude and growth."],
 ["Social commitment","Gowtham Concept School takes responsibility for educating students in all aspects. It is Dr. KKR’s dream that every student looks after their parents affectionately in old age. Students are encouraged to be helpful, socially responsible and positive, and to lend a hand to the deprived and down-trodden."],
 ["Human values","The school emphasizes ethics, human values and human relations. Religion, caste and creed have no room here. A student is moulded to live a happy and contented life without hurting others, by maintaining cordial human relations."]
];

type Page = { intro: string; points: string[]; more: string; faq: [string,string][] };
export const content: Record<string,Page> = {
"About": {
  intro: "Gowtham aims for a deep grasp of fundamentals, together with good character.",
  points: ["Concepts are taught carefully and repeated until understood.", "Assignments give time to apply what is learnt.", "Values and respect are part of daily learning."],
  more: "Learning at Gowtham begins with understanding, not memorising. Teachers explain, give examples, set practice work and clear doubts before moving ahead.",
  faq: [["What makes the teaching different?", "The focus is on concepts first, so students can use what they know on new questions."], ["What should a child gain?", "Strong basics, self-discipline and respect for others."]]
},
"AIMS": {
  intro: "We aim to build strong concepts, good character and independent thinking.",
  points: ["Help every student think analytically.", "Encourage care for parents and society.", "Prepare students for competitive exams."],
  more: "We want every student to leave school with confidence in the basics and the courage to attempt difficult problems.",
  faq: [["How are these aims reached?", "Through clear teaching, regular practice and guidance on behaviour."], ["How can parents help?", "Keep a steady study routine at home and stay in touch with teachers."]]
},
"FACT": {
  intro: "A school is best judged by what its old students go on to achieve.",
  points: ["Ask how former students did in competitive exams.", "Look beyond class 10 totals.", "Follow the progress of alumni."],
  more: "Marks in one examination do not tell the whole story. Parents should ask how a school teaches and how it supports each child.",
  faq: [["What should parents ask first?", "Ask what old students have achieved after leaving the school."], ["Are totals enough?", "No. Understanding of the subject matters for later examinations."]]
},
"Social Commitment": {
  intro: "Education should help the student and also the community.",
  points: ["Help people who have less.", "Treat everyone equally.", "Care for parents with affection."],
  more: "Students are encouraged to notice the needs of people around them. Small acts of sharing and helping build a habit of service.",
  faq: [["Why teach social duty at school?", "Children who learn to care early carry that habit into adult life."], ["Where does it start?", "With respect for parents, teachers and classmates."]]
},
"Alumni": {
  intro: "Our old students carry the Gowtham values into the world.",
  points: ["Stay connected with teachers.", "Share your journey with juniors.", "Give back to your community."],
  more: "Alumni can inspire current students by sharing what they studied, where they work and what they learnt at school.",
  faq: [["How can alumni help?", "By giving talks, career advice and encouragement."], ["How to get in touch?", "Use the contact page and mention your batch and branch."]]
},
"Admissions": {
  intro: "Begin your child’s journey at a Gowtham campus near you.",
  points: ["Choose the nearest branch.", "Visit and meet the teachers.", "Ask about classes and fees."],
  more: "Choosing a school is an important family decision. See the classrooms and ask how your child will be supported.",
  faq: [["What should we check on a visit?", "Teaching method, safety, travel and daily timings."], ["Can fees be paid online?", "Yes, use your branch’s payment button on this page."]]
},
"Admission Process": {
  intro: "Joining is a simple, step by step process.",
  points: ["Send an enquiry.", "Visit the campus and talk with us.", "Submit documents and pay fees."],
  more: "Begin with an enquiry. After a visit and discussion about the class required, complete the documents and fees to confirm the seat.",
  faq: [["Which documents are needed?", "Ask the branch office for its current list."], ["Is a test needed?", "Please confirm with the branch for your child’s class."]]
},
"Enquiry": {
  intro: "Tell us about your child and the class you are looking for.",
  points: ["Share your preferred branch.", "Leave a reachable phone number.", "Ask any admission question."],
  more: "Tell us the present class, the class you want to join and the branch you prefer, so the school can give a useful answer.",
  faq: [["What should the message include?", "The child’s class, your town and your question."], ["Can we visit first?", "Contact the branch to arrange a suitable time."]]
},
"Withdrawal Policy": {
  intro: "The school’s official withdrawal terms will appear here.",
  points: ["Speak to the office first.", "Keep fee receipts safely.", "Submit requests in writing."],
  more: "Before withdrawing a student, meet the school office to understand the steps, documents and dues. The official policy applies.",
  faq: [["Is there a fee refund?", "Only the official policy can answer this. Please ask the office."], ["Who receives the request?", "Your branch office."]]
},
"Achievements": {
  intro: "The school reports that its students secured 44 ranks in IIT Ramaiah’s test.",
  points: ["Olympiad problems in maths practice.", "Strong physics concepts.", "Problem solving in chemistry."],
  more: "Results grow from steady effort. Practice, chapter tests and doubt-clearing show students where they are strong and where to work more.",
  faq: [["How are students prepared?", "Chapter by chapter, with assignments and examinations."], ["Where are latest results?", "See the JEE Main and IIT links on the home page."]]
},
"10th Class": {
  intro: "Class 10 results will be listed here year by year.",
  points: ["SSC results.", "CBSE results.", "Official marks to be added."],
  more: "Class 10 is an important milestone. Revision, practice papers and feedback help students write with confidence.",
  faq: [["How to revise well?", "Study a little every day and practise writing full answers."], ["Where are older results?", "The school can add them here by academic year."]]
},
"National Level Test": {
  intro: "National level test results will be listed here.",
  points: ["Year-wise ranks.", "Student names shared with permission.", "Details of each test."],
  more: "National level tests give students experience of wider competition and teach careful thinking and time management.",
  faq: [["Why take these tests?", "They show how well concepts are understood."], ["How to prepare?", "Practise regularly and review every mistake."]]
},
"Campus": {
  intro: "A campus should support focused study and active days.",
  points: ["Classrooms for attentive learning.", "Labs and a library for discovery.", "Space to play and grow."],
  more: "A good school day includes time to learn, read, experiment and play. Every space should help children feel safe and welcome.",
  faq: [["Can parents see the campus?", "Contact the branch to plan a visit."], ["What should we look for?", "Cleanliness, safety, light and space."]]
},
"Labs": {
  intro: "Students understand better when they learn by doing.",
  points: ["Science experiments.", "Computer practice.", "Teachers guide every activity."],
  more: "In the lab, students observe, question and record. Working with their hands connects textbook ideas with real life.",
  faq: [["What do children learn?", "To follow steps safely and draw conclusions."], ["Why record results?", "It builds careful thinking."]]
},
"Library": {
  intro: "The library builds a reading habit with books on many subjects.",
  points: ["Regular library periods.", "Books issued to students.", "Multimedia for lower classes."],
  more: "Reading improves vocabulary, imagination and understanding in every subject.",
  faq: [["How is reading encouraged?", "Library periods and activities make reading a regular habit."], ["How can parents help?", "Read with your child and talk about the story."]]
},
"Sports": {
  intro: "Play builds health, confidence and teamwork.",
  points: ["Outdoor games.", "Indoor games.", "Every child is encouraged to join."],
  more: "Sport teaches children to follow rules, work as a team and accept both winning and losing.",
  faq: [["Does sport affect study?", "A healthy break often helps children concentrate."], ["What should a child bring?", "Suitable clothes, shoes and water."]]
},
"Events": {
  intro: "School events give every child a stage.",
  points: ["Cultural programmes.", "Festivals.", "Competitions."],
  more: "Events let children sing, speak, act, create and lead. Preparing together builds friendships.",
  faq: [["Can shy children take part?", "Yes. Small roles are a good way to start."], ["How are parents informed?", "Check notices from your branch."]]
},
"Primary": {
  intro: "Young children learn faster and remember longer through games.",
  points: ["Play-way lessons.", "Attention to each child.", "Strong early basics."],
  more: "Stories, games, rhymes and activities help children build language and number skills in a happy setting.",
  faq: [["Why learn through play?", "Children stay curious and take part more."], ["What helps at home?", "Talking, reading and counting together."]]
},
"E Learning": {
  intro: "E-learning uses a computer to deliver part or all of a course.",
  points: ["Videos.", "Simulations.", "Test preparation."],
  more: "Pictures, videos and simulations make difficult topics easier to understand and let students revise again.",
  faq: [["Does it replace teachers?", "No. It supports the teacher’s lessons."], ["How much screen time?", "Keep it purposeful and take short breaks."]]
},
"Transportation": {
  intro: "Safe and regular travel matters to every family.",
  points: ["Ask about routes.", "Confirm timings.", "Ask about fees."],
  more: "Contact your branch to learn which areas are covered, when the vehicle arrives and what safety rules apply.",
  faq: [["How early to be ready?", "A few minutes before the pick-up time."], ["Who to call for delays?", "Your branch office."]]
},
"Robotics": {
  intro: "Students learn and play with robots, and meet the ideas behind AI.",
  points: ["Build machines and see them move.", "Code clear step by step instructions.", "Test, fix and try again."],
  more: "Robotics joins science, maths and creativity. Sensors gather information, programs make decisions and motors create movement.",
  faq: [["Is coding difficult?", "Start with simple commands and grow step by step."], ["What skills grow?", "Logic, patience and teamwork."]]
},
"Careers": {
  intro: "We are looking for experienced faculty.",
  points: ["Mathematics teachers.", "Physics teachers.", "Apply through the contact page."],
  more: "Good teachers explain clearly, listen patiently and keep learning.",
  faq: [["What to send?", "Qualifications, experience, subject and contact number."], ["Which branch?", "Mention the town you prefer."]]
},
"Branches": {
  intro: "Find a Gowtham campus near you.",
  points: ["Branches across Andhra Pradesh.", "A branch in Hyderabad.", "Visit and enquire in person."],
  more: "Classes and facilities may differ. Contact the branch nearest to you. Each card shows a famous place in or near that town.",
  faq: [["How to choose a branch?", "Think about distance, travel and the classes offered."], ["Can we enquire online?", "Yes, use the enquiry page."]]
},
"Contact Us": {
  intro: "We are happy to hear from parents, students and well-wishers.",
  points: ["Admission questions.", "School information.", "Branch details."],
  more: "Choose the right branch and tell us how we can help. Include your name and phone number.",
  faq: [["What is the fastest way?", "Visit or call your branch office."], ["What to include?", "Name, branch, class and question."]]
},
"Query / Suggestions": {
  intro: "Your questions and ideas help us improve.",
  points: ["Ask a question.", "Suggest an idea.", "Report a problem."],
  more: "Parents and students see things that help a school improve. Write clearly and mention the branch and class.",
  faq: [["What makes a useful suggestion?", "Say what happened and what would help."], ["Is urgent help needed?", "Call the branch directly."]]
},
"Interaction with Dr. KKR": {
  intro: "Send your question or message for Dr. KKR.",
  points: ["Parents can share concerns.", "Students can ask for guidance.", "Alumni can share memories."],
  more: "This page is for parents, students and alumni who wish to share a question, an experience or a request for guidance.",
  faq: [["What can I ask about?", "Studies, values, guidance and school matters."], ["How to write?", "Keep it short and include your contact details."]]
},
"Useful Links": {
  intro: "Quick links for students and parents.",
  points: ["Examination results.", "Online fee payment.", "E-learning resources."],
  more: "Keep this page for services you use often. Check that a payment or result page is official before entering details.",
  faq: [["Where to pay fees?", "On the Admissions page."], ["Link not working?", "Tell the branch office."]]
},
"Privacy Policy": {
  intro: "The school’s official privacy policy will appear here.",
  points: ["What is collected.", "How it is used.", "Whom to contact."],
  more: "Personal details shared with a school should be handled with care. The official policy must explain what is collected and why.",
  faq: [["Can details be corrected?", "Ask the school office."], ["Who can see them?", "The official policy should state this."]]
}
};

// Real school details to be added
export const fill: Record<string,string[]> = {
 "About": [
  "Year the school started",
  "Number of students and teachers"
 ],
 "Admissions": [
  "Classes offered",
  "Admission dates",
  "Office phone number"
 ],
 "Admission Process": [
  "List of documents",
  "Fee details"
 ],
 "Withdrawal Policy": [
  "Official policy text"
 ],
 "10th Class": [
  "Year, pass percentage and toppers"
 ],
 "National Level Test": [
  "Test name, year and ranks"
 ],
 "Transportation": [
  "Routes and timings",
  "Transport phone number"
 ],
 "Events": [
  "Event names, dates and photos"
 ],
 "Sports": [
  "Games offered and awards"
 ],
 "Careers": [
  "HR email address"
 ],
 "Contact Us": [
  "Head office address",
  "Phone and email"
 ],
 "Privacy Policy": [
  "Official policy text"
 ]
};