$(document).ready(function(){
    let serialNumber=0;
    $("#questions").hide();
    $("#continuebutton").click(function(){
        if(validateForm()){
            $("#questions").slideDown("slow");
        }
        
    });
    $("#resetbutton").click(function(){
        document.getElementById("my-form").reset();
        $("#questions").slideUp(500);
    });
    function validateForm(){
        let firstName=$("#firstname").val().trim();
        let lastName=$("#lastname").val().trim();
        let email=$("#email").val().trim();
        let phone=$("#phone").val().trim();
        let dob=$("#dob").val();
        let gender=$("input[name='gender']:checked").val();
        let address=$("#address").val().trim();
        if(firstName===""){
            alert("First Name cannot be empty");
            return false;
        }
        if(lastName===""){
            alert("Last name cannot be empty");
            return false;
        }
        if(email==="" || !document.getElementById("email").checkValidity()){
            alert("Email is invalid");
            return false;
        }
        if(phone.length!=10 || !document.getElementById("phone").checkValidity()){
            alert("Length of phone number must be 10 digits");
            return false;
        }
        if(!gender){
            alert("Gender must be chosen");
            return false;
        }
        if(address===""){
            alert("Address cannot be empty");
            return false;
        }
        if(dob===""){
            alert("Date of birth cannot be empty");
            return false;
        }
        if(new Date(dob+"T00:00:00")>new Date()){
            alert("Dob cannot be in the future");
            return false;
        }
        if($("input[name='goal']:checked").length>2){
            alert("Cannot pick more than 2 choices");
            return false;
        }
        return true;
    }
    $("#my-form").submit(function(){
        if(!validateForm()){
            return false;
        }
        let firstName=$("#firstname").val().trim();
        let lastName=$("#lastname").val().trim();
        let email=$("#email").val().trim();
        let phone=$("#phone").val().trim();
        let dob=$("#dob").val();
        let gender=$("input[name='gender']:checked").val();
        let address=$("#address").val().trim();
        let goals=$("input[name='goal']:checked").map(function(){
            return $(this).val();
        }).get().join(", ");
        let confidence=$("input[name='confidence']:checked").val() || "";
        let occupation=$("#occupation").val();
        let hours=$("input[name='hours']:checked").val() || "";
        let reasons=$("input[name='reason']:checked").map(function(){
            return $(this).val();
        }).get().join(", ");
        let status="No";
        if(goals!=="" || confidence!=="" || occupation!=="" || hours!=="" || reasons!==""){
            status="Yes";
        }
        serialNumber++;
        let row=$("<tr>");
        row.append($("<td>").text(serialNumber));
        row.append($("<td>").text(firstName+" "+lastName));
        row.append($("<td>").text(email));
        row.append($("<td>").text(phone));
        row.append($("<td>").text(dob));
        row.append($("<td>").text(gender));
        row.append($("<td>").text(address));
        row.append($("<td>").text(goals || "-"));
        row.append($("<td>").text(confidence || "-"));
        row.append($("<td>").text(occupation || "-"));
        row.append($("<td>").text(hours || "-"));
        row.append($("<td>").text(reasons || "-"));
        row.append($("<td>").text(status));
        $("#tableBody").append(row);
        document.getElementById("my-form").reset();
        $("#questions").slideUp(500);
        alert("Student Registered Successfully");
        return false;
    });
});