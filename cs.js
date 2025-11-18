function legalAge(age){
if(age>=18){
    console.log("You are ana adult");
}else{
    console.log("You are a minor");
}
}
legalAge(690);

function computeGrade(grade){

if(grade>=94.5){
    console.log("1");
}else if(grade>=91.5){
    console.log("1.25");
}else if(grade>=89.5){
    console.log("1.5");
}else if(grade>=86.5){
    console.log("1.75");
}else if(grade>=84.5){      
    console.log("2");
}else{
    console.log("Not ithin the transmutation");

}
}
computeGrade(87);

function login(username,password){
    if(username=== "cliffy"){
        if(password=== 12345){
    console.log("Welcome User");
        
    }else{
        console.log("Invalid login credentials");
    }
}else{
    console.log("Invalid user");

    }
    }
//login("cliffy",12345) 

function ticketPrice(age){
    if(age< 18){
        if (age<5){
            console.log("Ticket; Free");
        }else{
            console
        console.log("Ticket: Child Price");
        }
    }else{
        if (age>=60){
            console.log("Ticket: Senior Discount");
        }else{
            console.log("Ticket: Adult Price");
        }
    }
}
ticketPrice(70);