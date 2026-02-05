//   const speedUp = document.querySelector("#speedUp");
//  const speedDown = document.querySelector("#speedDown");
//   const volumeUp = document.querySelector("#volumeUp");
//   const volumeDown = document.querySelector("#volumeDown");
const videoBtn = document.querySelector("#videoBtn");
const videoInput = document.querySelector("#videoInput");
const videoPlayer = document.querySelector("#main");

//   const speedUpHandler =  () => {
// // // //     //alert("Speed up was clicked");
// // // //     const vedioElement = document.querySelector(".main .video");
// // // //     if(isVideoPresent !== null){
// // // //         //video is present
// // // //         videoElement.defaultPlaybackRate = videoElement.defaultPlaybackRate + 0.1;
// // // //     }
//    }

const handleInput =  () => {
    console.log("Input is clicked");
    videoInput.click();
}
const acceptInputHandler = (obj) => {
    const selectedVideo = obj.target.files[0];
   // src ->base 64
   const link = URL.createObjectURL(selectedVideo);
   const videoElement = document.createElement("video");
   videoElement.src = link;
   videoElement.setAttribute("class","video");
   videoPlayer.appendChild(videoElement);
//    videoElement.controls="true";
   videoElement.play();
   videoElement.volume = 0.3;
   videoElement.addEventListener("loadedmetadata",function(){

   })
   

   //how to inc/dec the volume of a video in js
   // how to inc/dec the speed of a video in js

}
// speedUp.addEventListener("click", speedUpHandler);
videoBtn.addEventListener("click",handleInput);
videoInput.addEventListener("change", acceptInputHandler);

/***************volume and speed***************************/
// select the element
 const speedUp = document.querySelector("#speedUp");
 const speedDown = document.querySelector("#speedDown");
 const volumeUp = document.querySelector("#volumeUp");
 const volumeDown = document.querySelector("#volumeDown");
 const toast = document.querySelector(".toast");

 const speedUpHandler =()=>{
   // * where is the video ->
     
     const videoElement = document.querySelector("video");
         if(videoElement == null){
            return;
         }
         //i want this palyaback seed at max 200%
         if(videoElement.playbackRate > 2){
           return;
         }
         const increaseSpeed = videoElement.playbackRate + 0.5;
         videoElement.playbackRate = increaseSpeed;
        
         //toast show
         showToast(increaseSpeed+"X");
         
         
         
         // * which property you will increase to increase its speed

            // * how much you want to increase
       



 }
 
 const speedDownHandler = () => {
   const videoElement = document.querySelector("video");
         if(videoElement == null){
            return;
         }
         if(videoElement.playbackRate > 0){
            const decreaseSpeed = videoElement.playbackRate - 0.5;
            videoElement.playbackRate = decreaseSpeed;
            console.log("decreaseSpeed",decreaseSpeed);

            showToast(decreaseSpeed+"X");
            
         }
         // video -> speed decrease karni hai
         
 }
 const volumeUpHandler = () => {
   //select the video
   const videoElement = document.querySelector("video");
   if(videoElement == null){
      return;
   }
   if(videoElement.volume >= 0.99){
      return;
   }
   const increasedVolume = videoElement.volume + 0.1
   videoElement.volume = increasedVolume ;
   // console.log("increase volume",increasedVolume);
   //property to play with volume
   const percentage = (increasedVolume * 100) + "%";
   showToast(percentage);
   
 }
 const volumeDownHandler = () => {
   const videoElement = document.querySelector("video");
   if(videoElement == null){
      return;
   }
   if(videoElement.volume <= 0.1){
      return;
   }
   const decreaseVolume =  videoElement.volume - 0.1;
   videoElement.volume =decreaseVolume;
  
   const percentage = (decreaseVolume * 100) + "%";
   showToast(percentage);
   

 }
 function showToast(message) {
   toast.textContent = message;
         toast.style.display = "block";
         setTimeout(() => {
            toast.style.display = "none"
         },1000);
 }
//  on which event your logic should trigger
speedUp.addEventListener("click",speedUpHandler);
speedDown.addEventListener("click",speedDownHandler);
volumeUp.addEventListener("click",volumeUpHandler);
volumeDown.addEventListener("click",volumeDownHandler);





/**********************controls***************************/

const handleFullscreen=() => {
   videoPlayer.requestFullscreen();

}
const fullScreenElemn =document.querySelector("#fullScreen");
fullScreenElemn.addEventListener("click",handleFullscreen);
