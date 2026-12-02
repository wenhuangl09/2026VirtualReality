
/* Note
   Feel free to use classes from past classwork and practical activities.  
   You may also create new classes.  
   If you wish to use objects from Unit 1, you can use cloneNode( ) to duplicate them. 
   As an added bonus you can also incorporate classes that have animations integrated into them. 
*/

/* Challenge 1
   Add appropriate classes to use as objects in your maze.  Choose characters to represent these objects and 
   position them in the maze. In Challenge 3 and 4, you will generate the maze along with any other object 
   you chose to put in the maze.  Get Creative!
*/

class Block {
  constructor(x,y,z) {
    this.obj = document.createElement("a-box");
    this.obj.setAttribute("color","gray");
    this.obj.setAttribute("position",{x:x,y:y,z:z});
    scene.append(this.obj);
  }
}

class Rock {
  constructor(x,y,z) {
    this.obj = document.createElement("a-dodecahedron");
    this.obj.setAttribute("color","gray");
    this.obj.setAttribute("radius",0.5);
    this.obj.setAttribute("position",{x:x,y:y,z:z});
    scene.append(this.obj);
  }
}

class Tree {
  constructor(x,y,z) {
    this.obj = document.createElement("a-cone");
    this.obj.setAttribute("color","green");
    this.obj.setAttribute("height",2);
    this.obj.setAttribute("position",{x:x,y:y,z:z});
    scene.append(this.obj);
  }
}

let maze = [
  "xxxxxxxxxxxxxxxxxxxxx",
  "S----x---------x-----x",
  "xxxx-x-xxxxxxx-x-xxx-x",
  "x----x-----T---x-x---x",
  "x-xxxxxxxxxxx-xx-x-x-x",
  "x-------o-----x--x-x-x",
  "x-xxxxxxxxxxxxx-xx-x-x",
  "x-----T---------x--x-x",
  "xxxxx-xxxxxxxxxxx-xx-x",
  "x---o-x---------x----x",
  "x-xxx-xxxxxxxxx-xxxxxx",
  "x-----x-------x------x",
  "x-xxxxx-xxxxx-xxxxxx-x",
  "x-------x---o--------x",
  "xxxxxxxxxxxxxxxxxxxxE"
];

/* Challenge 2
   Add appropriate classes to use as objects in your map.  Choose characters to represent these objects and position them on the map.   In Challenge 5 and 6, you will generate the map using the character representation of the objects you chose to place in the world. Get Creative!
*/

let scene;

window.addEventListener("DOMContentLoaded",function() {
  scene = document.querySelector("a-scene");

  for(let r = 0; r < maze.length; r++){
    /* Challenge 3
      Choose a technique to traverse the each character in the string.
    */ 

    let row = maze[r];
    let cols = row.split("");

    for(let c = 0; c < cols.length; c++){

      /* Challenge 4
         Make an appropriate decision based on the characters you chose to enter 
         in the maze.  Create an instance of the corresponding object.
      */

      if(cols[c] == "x"){
        new Block(c,1,r);
      }
      else if(cols[c] == "T"){
        new Tree(c,1,r);
      }
      else if(cols[c] == "o"){
        new Rock(c,0.5,r);
      }

    }
  }

})
