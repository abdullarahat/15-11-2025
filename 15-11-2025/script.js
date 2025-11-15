

let score = 700;
switch(true){
    case(score >=80 && score<=100):
    grade = "A+";
    console.log(grade);
    break;
   case(score >=70 && score<=89):
    grade = "A"
    console.log(grade);
    break;
       case(score >=60 && score<=79):
    grade = "A-"
    console.log(grade);
    break;
       case(score >=50 && score<=69):
    grade = "B"
    console.log(grade);
    break;
       case(score >=40 && score<=59):
    grade = "c"
    console.log(grade);
    break;
       case(score >=33 && score<=49):
    grade = "D"
    console.log(grade);
    break;
       case(score >=0 && score<=32):
    grade = "F"
    console.log(grade);
    break;
    default:
    grade="Invalid Score";
    console.log(grade);
}