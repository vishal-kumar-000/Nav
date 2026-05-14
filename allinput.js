function abc(){
   let show = document.querySelectorAll("div,select");
   let para = document.querySelectorAll("p");
  
  
   console.log(show);
   // console.log(show[0].children[1].value);

   //  access the text
   let allData = show[0].children[1].value;
   if(allData.length<=3){
      alert("wrong length fullName");
   }
   else{
      para[0].innerHTML = allData;
   }
   
   // access the password
   let allData1 = show[1].children[1].value;
   if(allData1.length<=5){
      alert("the password is wrong");
   }
   else{
       console.log(allData1);
   para[1].innerHTML = allData1;
   }
 


   // access the email
   let allData2 = show[2].children[1].value;
   console.log(allData2);
   para[2].innerHTML = allData2;
     
//   access the lucky number
   let allData3 = show[3].children[1].value;
   console.log(allData3);
   para[3].innerHTML = allData3;

   //  access the phone number
    let allData4 = show[4].children[1].value;
   console.log(allData4);
   para[4].innerHTML = allData4;


    //  access the the URL
    let allData5 = show[5].children[1].value;
   console.log(allData5);
   para[5].innerHTML = allData5;


   
    //  access the the Date
    let allData6 = show[6].children[1].value;
   console.log(allData6);
   para[6].innerHTML = allData6;


    //  access the the Time
    let allData7 = show[7].children[1].value;
   console.log(allData7);
   para[7].innerHTML = allData7;


   //  access the month
     let allData8 = show[8].children[1].value;
   console.log(allData8);
   para[8].innerHTML = allData8;


   // //  access the color
   //  let allData9 = show[9].children[1].value;
   // // console.log(allData9);
   // para[9].innerHTML = allData9;


    //  access the Range
    let allData10 = show[10].children[1].value;
   // console.log(allData10);
   para[10].innerHTML = allData10;
     
  // access the cheackbox index 0
   let allData11 = show[11].children[0].value;
   para[11].innerHTML = allData11;
   console.log(allData11);




 let allData15 = show[13].value;
 para[13].innerHTML = allData15;
//  console.log(allData15);
 

}

function colorOne(e){
   console.log(e.value);
   document.body.style.backgroundColor = "red";
}