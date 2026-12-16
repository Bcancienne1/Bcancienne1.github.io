function moveScenery() {
  // TODO 2: Move background scenery based on current level speed
  for (var i = 0; i < scenery.building.instances; i++) {
    var buildingInstance = scenery.building.instances[i];
    buildingInstance.x += buildingInstance.speedX + currentLevel.speed;
  }
}

function generateLevel() {
  // TODO 3: Generate the current level's game objects
} 
for (let i = 0; o < currentLevel.gameObjects.length; i++){
  let currentObject = currentLevel.gameObjects[i];
  console.log(currentObject.type, currentObject.kind);
  create(currentObject);
}

function create(obj) {
  // TODO 4: Create a game object based on its type and kind
}
function create(object) {
  if (object.type === "obstacle") {
    return makeObstacle(object);
  } else if (object.type === "enemy") {
    return makeEnemy(object);
  } else if (object.type === "powerup") {
    return makePowerup(object);
  } else if (object.type === "goal") {
    return makeGoal(object);
  } else if (object.type === "platform") {
    return makePlatform(object);
  }
}
function filterObjects(type) {
  // TODO 5: Return only the game objects of the specified type
}
let matches = [];
for (let i = 0; i < gameObjects.length; i++) {
  if (gameObjects[i].type === type) {
    matches.push(gameObjects[i]);
  }
}
return matches;

function moveGameObjects(objectList) {
  // TODO 6: Move all game objects of a single type based on speeds
}
for (var i = 0; i < objectList.length; i++) {
    var currentObject = objectList[i];
    currentObject.x += currentObject.speedX - currentLevel.speed;
  }
function handleProjectileCollisions() {
  // TODO 8: Handle collisions between projectiles and enemies
}
for (var i = 0; i < gameObjects.length; i++) {
    var currentObject = gameObjects[i];

    for (var j = 0; j < projectiles.length; j++) {
      var currentProjectile = projectiles[j];

      if (isCollidingWithProjectile(currentProjectile, currentObject) === true) {
        handleProjectileObjectCollision(i, j);
      }
    }
  }

function handleHallebotGenericCollisions() {
  // TODO 9: Handle collisions between Hallebot and game objects
}
 for (var i = 0; i < gameObjects.length; i++) {
    var currentObject = gameObjects[i];

    if (currentObject.type !== "platform") {
      if (isGenericCollision(currentObject) === true) {
        handleHallebotGenericCollision(i);
      }
    }
  }


function triggerLevelTransition() {
  // TODO 10: Transition to the next level or show win screen
}
currentLevelIndex++;
  gameObjects = [];

  if (currentLevelIndex >= LEVELS.length) {
    player.winConditionMet = true;
    return;
  }

  currentLevel = LEVELS[currentLevelIndex];
  generateLevel();
