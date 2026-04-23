window.addEventListener("load", () => {
  // console.log("와뇨")
  const pics = document.querySelectorAll(".pic");
  const lightBox = document.querySelector("#lightbox");
  const lightBoxImg = document.querySelector("#lightbox-img");
  // console.log(pics)
  pics.forEach((pic, index) => {
    // console.log(pic);
    pic.addEventListener("click", () => {
    //   console.log("click");
      lightBox.style.display = "block";
      // 클릭 시 해당하는 이미지 가지고 옴
      const bigSrc = pic.dataset.src;
      console.log(bigSrc);
    //   console.log(lightBoxImg.alt);
    lightBoxImg.src = bigSrc
    });
  });
  lightBox.addEventListener("click", () => {
    lightBox.style.display = "none";
  });
});
