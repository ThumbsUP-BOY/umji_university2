/* Fictional seed records only. Replace this repository with a Supabase adapter later. */
(function(){
"use strict";
const key="umji-lms-demo-v3";
const stamp="2027-03-18";
const collegeList=[
 {id:"ENG",name:"공과대학",en:"College of Engineering",departments:["전자전기공학과","컴퓨터공학과","기계공학과"]},
 {id:"HUM",name:"인문대학",en:"College of Humanities",departments:["국어국문학과","영어영문학과","철학과"]},
 {id:"SOC",name:"사회과학대학",en:"College of Social Sciences",departments:["심리학과","사회학과","행정학과"]},
 {id:"SCI",name:"자연과학대학",en:"College of Natural Sciences",departments:["수학과","물리학과","생명과학과"]},
 {id:"BUS",name:"경영대학",en:"College of Business",departments:["경영학과","회계학과","경제학과"]}
];
const users=[
 {id:"20270001",password:"student123",name:"엄지훈",en:"Jihoon Um",role:"student",college:"ENG",department:"전자전기공학과",year:1,active:true},
 {id:"20270002",password:"student123",name:"김서연",en:"Seoyeon Kim",role:"student",college:"SCI",department:"물리학과",year:1,active:true},
 {id:"P2027001",password:"prof123",name:"이도현",en:"Dohyeon Lee",role:"professor",college:"ENG",department:"전자전기공학과",active:true},
 {id:"P2027002",password:"prof123",name:"박지연",en:"Jiyeon Park",role:"professor",college:"SCI",department:"물리학과",active:true},
 {id:"P2027003",password:"prof123",name:"정수민",en:"Sumin Jung",role:"professor",college:"HUM",department:"영어영문학과",active:true},
 {id:"admin",password:"admin123",name:"학사운영 관리자",en:"Academic Administrator",role:"admin",active:true}
];
function makeWeeks(titles){return Array.from({length:15},(_,i)=>({n:i+1,title:titles[i]||((i===7?"중간고사":i===14?"기말고사":i===13?"종합 정리":i+1+"주차 심화 학습")),kind:i===7||i===14?"exam":"lesson",video:null,material:"",published:true,deadline:"2027-"+(i<4?"03":i<8?"04":i<12?"05":"06")+"-"+String((i%4+1)*7).padStart(2,"0")}));}
function c(id,title,en,col,dept,p,credits,type,slots,schedule,room,titles){return {id,title,en,college:col,department:dept,professor:p,credits,year:1,category:"전공기초",type,capacity:slots,schedule,room,status:"approved",weeks:makeWeeks(titles),gradeWeights:{mid:30,final:30,assignment:20,attendance:20},evaluation:"absolute",notes:"본 과정은 주차별 학습과 실습을 통해 기본 개념을 이해하고 적용하는 것을 목표로 합니다.",notices:[{id:"n"+id,title:"2027학년도 1학기 강의 안내",text:"강의계획서와 주차별 학습 일정을 확인하세요.",date:stamp}],questions:[],assignments:[],quizzes:[]};}
const courses=[
 c("ENG101","공학수학 I","Engineering Mathematics I","ENG","전자전기공학과","P2027001",3,"혼합",40,"월 09:00 · 수 09:00","공학관 201",["오리엔테이션","함수와 극한","미분의 기본 개념","미분법의 응용","적분","벡터와 행렬"]),
 c("ENG102","프로그래밍 기초","Introduction to Programming","ENG","컴퓨터공학과","P2027001",3,"온라인",45,"화 13:00 · 목 13:00","온라인",["개발 환경 구성","변수와 자료형","조건문과 반복문","함수","배열"]),
 c("SCI101","일반물리학 I","General Physics I","SCI","물리학과","P2027002",3,"혼합",50,"월 13:00 · 수 13:00","자연관 103",["물리량과 단위","운동학","뉴턴의 운동법칙","에너지와 일"]),
 c("ENG203","회로이론 I","Circuit Theory I","ENG","전자전기공학과","P2027001",3,"오프라인",36,"화 10:00 · 목 10:00","공학관 302",["회로의 기본 개념","옴의 법칙","키르히호프 법칙"]),
 c("HUM101","대학영어","College English","HUM","영어영문학과","P2027003",2,"온라인",60,"금 10:00","온라인",["Reading skills","Academic vocabulary","Writing basics"]),
 c("SOC101","심리학개론","Introduction to Psychology","SOC","심리학과","P2027003",3,"오프라인",50,"월 15:00","인문관 205",["심리학의 역사","인지와 지각","학습"]),
 c("BUS101","경영학원론","Principles of Management","BUS","경영학과","P2027003",3,"혼합",45,"수 15:00","경영관 101",["경영의 기초","조직과 전략","마케팅"])
];
courses[0].assignments=[{id:"A01",title:"함수 및 극한 연습문제",description:"교재 2장 연습문제 1~5번 풀이를 작성하여 제출하세요.",due:"2027-03-23",max:100,penalty:10},{id:"A02",title:"미분 개념 요약 보고서",description:"미분의 의미를 실제 예시와 함께 한 페이지로 정리하세요.",due:"2027-03-30",max:100,penalty:10}];
courses[1].assignments=[{id:"A03",title:"조건문 실습 코드",description:"조건문을 사용한 간단한 프로그램을 작성해 제출하세요.",due:"2027-03-25",max:100,penalty:10}];
courses[2].assignments=[{id:"A04",title:"운동학 계산 연습",description:"등가속도 운동 문제를 풀이하세요.",due:"2027-03-29",max:100,penalty:10}];
courses[0].quizzes=[{id:"Q01",title:"3주차 미분 개념 퀴즈",start:"2027-03-18",due:"2027-03-25",minutes:10,attempts:2,shuffle:true,questions:[{id:"q1",type:"single",text:"함수 f(x) = x²의 도함수는?",options:["x","2x","x²","2"],answer:"2x",points:40},{id:"q2",type:"single",text:"상수 함수의 도함수는?",options:["0","1","x","정의 불가"],answer:"0",points:30},{id:"q3",type:"short",text:"f(x) = 3x의 도함수를 숫자로 쓰세요.",options:[],answer:"3",points:30}]}];
courses[1].quizzes=[{id:"Q02",title:"프로그래밍 기초 퀴즈",start:stamp,due:"2027-03-27",minutes:10,attempts:1,shuffle:true,questions:[{id:"q1",type:"single",text:"조건 분기를 표현하는 대표적인 키워드는?",options:["if","return","import","class"],answer:"if",points:100}]}];
courses[0].weeks[3].video={type:"asset",src:"assets/lecture-demo.mp4",name:"샘플 강의"};
const enrollments=[
 {id:"E01",user:"20270001",course:"ENG101",status:"approved",date:"2027-03-02"},
 {id:"E02",user:"20270001",course:"ENG102",status:"approved",date:"2027-03-02"},
 {id:"E03",user:"20270001",course:"SCI101",status:"approved",date:"2027-03-02"},
 {id:"E04",user:"20270001",course:"ENG203",status:"pending",date:stamp},
 {id:"E05",user:"20270002",course:"SCI101",status:"approved",date:"2027-03-02"},
 {id:"E06",user:"20270002",course:"ENG101",status:"pending",date:stamp}];
const seed={users,colleges:collegeList,courses,enrollments,term:{year:2027,semester:1,applicationStart:"2027-03-01",applicationEnd:"2027-03-31",simDate:stamp},progress:{"20270001|ENG101|1":{pct:100,segments:[],position:0},"20270001|ENG101|2":{pct:100,segments:[],position:0},"20270001|ENG101|3":{pct:65,segments:[],position:0},"20270001|ENG102|1":{pct:100,segments:[],position:0},"20270001|ENG102|2":{pct:100,segments:[],position:0},"20270001|ENG102|3":{pct:85,segments:[],position:0},"20270001|SCI101|1":{pct:100,segments:[],position:0},"20270001|SCI101|2":{pct:95,segments:[],position:0},"20270001|SCI101|3":{pct:40,segments:[],position:0}},submissions:[],attempts:[],attendance:{},codes:{},grades:[{user:"20270001",course:"ENG101",percent:94,grade:"A+",gpa:4.5,published:true},{user:"20270001",course:"ENG102",percent:88,grade:"B+",gpa:3.5,published:true}],notes:{"20270001|ENG101":"함수의 극한과 미분 정의 복습하기."},todos:{"20270001":[{id:"T1",title:"공학수학 과제 제출",done:false},{id:"T2",title:"프로그래밍 3주차 영상 수강",done:false},{id:"T3",title:"수강신청 결과 확인",done:true}]},notices:[{id:"N1",title:"2027학년도 1학기 수강신청 안내",date:"2027-03-02",text:"수강신청은 정해진 기간에만 가능합니다. 관리자의 승인 이후 강의실을 이용할 수 있습니다."},{id:"N2",title:"LMS 온라인 학습 진도 및 출석 인정 기준",date:"2027-03-05",text:"온라인 강의는 실제 시청 구간 90% 이상 완료 시 출석 인정됩니다."},{id:"N3",title:"시험 응시 및 과제 제출 유의사항",date:"2027-03-10",text:"시험 시간을 준수하고 과제 제출 후 제출 상태를 확인하세요."}],logs:[]};
function copy(v){return JSON.parse(JSON.stringify(v))}
let db=copy(seed);
try{const saved=sessionStorage.getItem(key);if(saved){const temp=JSON.parse(saved);if(temp&&temp.users&&temp.courses)db=temp}}catch(e){}
function save(){try{sessionStorage.setItem(key,JSON.stringify(db))}catch(e){console.warn("Demo storage unavailable",e)}}
window.Repo={get:()=>db,mutate:fn=>{const v=fn(db);save();return v},reset:()=>{db=copy(seed);save()},uid:()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7),makeWeeks,save,roleLabels:{student:"학생",professor:"교수자",admin:"관리자"}};
})();
