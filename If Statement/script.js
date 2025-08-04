///---------------If Statement ------------

/*let temprature = 30;

if ( temprature > 51 ){
    console.log( "Hot");

}else if ( temprature > 25){
    console.log("Cold");

}else {
    console.log(" Normal Weather");
    }*/




////------(ERP)---Early Return Pattern-----------------//////


function getGrade (numbers){
    if (numbers <= 100 && numbers >= 89){
        return "Grade A";

    }else if  (numbers <=90 && numbers>=79){
        return "Grade B";

    }else if (numbers <= 80 && numbers >= 69){
        return " Grade C";

    }else if (numbers <= 70 && numbers >= 59){
        return " Grade D";
        
    }else if (numbers <= 60 && numbers >= 49){
        return " Grade E";
        
    }else if (numbers <= 48 && numbers >= 33){
        return " Grade F";
        
    }else if (numbers <= 32 && numbers >= 0){
        return " Fail";
        
    }else {return"Invalid Numbers"};

    
}

console.log(getGrade(71));