function calculateGrade(){

    let course = document.getElementById("course").value;
    let score = Number(document.getElementById("score").value);

    let grade = "";

    if(score >= 70 && score <= 100){
        grade = "A";
    }

    else if(score >= 60){
        grade = "B";
    }

    else if(score >= 50){
        grade = "C";
    }

    else if(score >= 45){
        grade = "D";
    }

    else if(score >= 40){
        grade = "E";
    }

    else if(score >= 0){
        grade = "F";
    }

    else{
        grade = "Invalid Score";
    }

    document.getElementById("result").innerHTML =
    "<h3>Result</h3>" +
    "<p><strong>Course:</strong> " + course + "</p>" +
    "<p><strong>Score:</strong> " + score + "</p>" +
    "<p><strong>Grade:</strong> " + grade + "</p>";
}