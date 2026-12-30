export const U = "https://kkrgowtham.com/?page_id=";
export const towns = ["Gudavalli","Vijayawada","Guntur","Nellore","Tanuku","Gudiwada","Hyderabad","Rajahmundry","Eluru","Kakinada","Vizag","Aagiripalli"];
export const pay: [string,string][] = [["Gudavalli","NTU4ODY"],["Anandapuram","NTU5NjY"],["Gudivada","NTU4NjY"],["Kushaiguda","NTU5NDY"]];
export const menu: [string,string[]][] = [
 ["About",["About","AIMS","FACT","Social Commitment","Alumni"]],
 ["Admissions",["Admissions","Admission Process","Enquiry","Withdrawal Policy"]],
 ["Achievements",["Achievements","10th Class","National Level Test"]],
 ["Campus life",["Campus","Labs","Library","Sports","Events","Primary","E Learning","Transportation","Robotics","Careers"]],
 ["Branches",["Branches"]],
 ["Contact",["Contact Us","Query / Suggestions","Interaction with Dr. KKR","Useful Links","Privacy Policy"]]];
export const about: Record<string,string> = {
 "Primary":"Children learn fast and retain longer when taught through games. Play way methods have been found to be very effective in a child’s education.",
 "E Learning":"E-learning is using a computer to deliver part, or all, of a course in a school.",
 "Transportation":"Gowtham Concept School, an educational institution with a difference, is established in Gudiwada near Vijayawada.",
 "Robotics":"Robotics is now in KKR Gowtham. Learn and play with all robots.",
 "Careers":"We are looking for experienced faculty in the fields of Mathematics and Physics."};
export const slug = (s:string) => s.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/-$/,"");
