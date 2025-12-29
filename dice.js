var dice_img = document.querySelectorAll("img")
dice_img[0].setAttribute("src", "./images/dice" + Math.floor(Math.random()*6 + 1) + ".png");
dice_img[1].setAttribute("src", "./images/dice" + Math.floor(Math.random()*6 + 1) + ".png");

var player_1 = dice_img[0].getAttribute("src");
var player_2 = dice_img[1].getAttribute("src");
if(parseInt(player_1[13]) > parseInt(player_2[13])){
  document.querySelector("h1").innerHTML = "Player 1 Wins!";
}else if(parseInt(player_2[13]) > parseInt(player_1[13])){
  document.querySelector("h1").innerHTML = "Player 2 Wins!";
}else{
  document.querySelector("h1").innerHTML = "Draw!";
}
