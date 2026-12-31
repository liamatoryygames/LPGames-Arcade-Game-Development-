gdjs.Game_32SceneCode = {};
gdjs.Game_32SceneCode.localVariables = [];
gdjs.Game_32SceneCode.idToCallbackMap = new Map();
gdjs.Game_32SceneCode.GDGameOverDialogObjects2_1final = [];

gdjs.Game_32SceneCode.GDPlayerObjects1= [];
gdjs.Game_32SceneCode.GDPlayerObjects2= [];
gdjs.Game_32SceneCode.GDPlayerObjects3= [];
gdjs.Game_32SceneCode.GDBackgroundObjects1= [];
gdjs.Game_32SceneCode.GDBackgroundObjects2= [];
gdjs.Game_32SceneCode.GDBackgroundObjects3= [];
gdjs.Game_32SceneCode.GDBoundaryObjects1= [];
gdjs.Game_32SceneCode.GDBoundaryObjects2= [];
gdjs.Game_32SceneCode.GDBoundaryObjects3= [];
gdjs.Game_32SceneCode.GDCoinObjects1= [];
gdjs.Game_32SceneCode.GDCoinObjects2= [];
gdjs.Game_32SceneCode.GDCoinObjects3= [];
gdjs.Game_32SceneCode.GDDecorBirdPinkObjects1= [];
gdjs.Game_32SceneCode.GDDecorBirdPinkObjects2= [];
gdjs.Game_32SceneCode.GDDecorBirdPinkObjects3= [];
gdjs.Game_32SceneCode.GDDecorBirdTealObjects1= [];
gdjs.Game_32SceneCode.GDDecorBirdTealObjects2= [];
gdjs.Game_32SceneCode.GDDecorBirdTealObjects3= [];
gdjs.Game_32SceneCode.GDDecorBirdPurpleObjects1= [];
gdjs.Game_32SceneCode.GDDecorBirdPurpleObjects2= [];
gdjs.Game_32SceneCode.GDDecorBirdPurpleObjects3= [];
gdjs.Game_32SceneCode.GDDecorBirdOrangeObjects1= [];
gdjs.Game_32SceneCode.GDDecorBirdOrangeObjects2= [];
gdjs.Game_32SceneCode.GDDecorBirdOrangeObjects3= [];
gdjs.Game_32SceneCode.GDCloudObjects1= [];
gdjs.Game_32SceneCode.GDCloudObjects2= [];
gdjs.Game_32SceneCode.GDCloudObjects3= [];
gdjs.Game_32SceneCode.GDScoreCounterObjects1= [];
gdjs.Game_32SceneCode.GDScoreCounterObjects2= [];
gdjs.Game_32SceneCode.GDScoreCounterObjects3= [];
gdjs.Game_32SceneCode.GDGameOverDialogObjects1= [];
gdjs.Game_32SceneCode.GDGameOverDialogObjects2= [];
gdjs.Game_32SceneCode.GDGameOverDialogObjects3= [];
gdjs.Game_32SceneCode.GDTitleTextObjects1= [];
gdjs.Game_32SceneCode.GDTitleTextObjects2= [];
gdjs.Game_32SceneCode.GDTitleTextObjects3= [];
gdjs.Game_32SceneCode.GDHintTextObjects1= [];
gdjs.Game_32SceneCode.GDHintTextObjects2= [];
gdjs.Game_32SceneCode.GDHintTextObjects3= [];
gdjs.Game_32SceneCode.GDSkyBackgroundObjects1= [];
gdjs.Game_32SceneCode.GDSkyBackgroundObjects2= [];
gdjs.Game_32SceneCode.GDSkyBackgroundObjects3= [];


gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.Game_32SceneCode.GDPlayerObjects1});
gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDBoundaryObjects1Objects = Hashtable.newFrom({"Boundary": gdjs.Game_32SceneCode.GDBoundaryObjects1});
gdjs.Game_32SceneCode.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(2).getAsNumber() > runtimeScene.getGame().getVariables().getFromIndex(0).getAsNumber());
}
if (isConditionTrue_0) {
{runtimeScene.getGame().getVariables().getFromIndex(0).setNumber(runtimeScene.getScene().getVariables().getFromIndex(2).getAsNumber());
}
{gdjs.evtTools.storage.writeNumberInJSONFile("Save", "BestScore", runtimeScene.getGame().getVariables().getFromIndex(0).getAsNumber());
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("GameOverDialog"), gdjs.Game_32SceneCode.GDGameOverDialogObjects1);
{for(var i = 0, len = gdjs.Game_32SceneCode.GDGameOverDialogObjects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDGameOverDialogObjects1[i].SetScore(runtimeScene.getScene().getVariables().getFromIndex(2).getAsNumber(), null);
}
}
{for(var i = 0, len = gdjs.Game_32SceneCode.GDGameOverDialogObjects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDGameOverDialogObjects1[i].SetBestScore(runtimeScene.getGame().getVariables().getFromIndex(0).getAsNumber(), null);
}
}
{gdjs.evtTools.camera.showLayer(runtimeScene, "GameOver");
}
{for(var i = 0, len = gdjs.Game_32SceneCode.GDGameOverDialogObjects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDGameOverDialogObjects1[i].TweenIn(null);
}
}
}

}


};gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.Game_32SceneCode.GDPlayerObjects1});
gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDCoinObjects1Objects = Hashtable.newFrom({"Coin": gdjs.Game_32SceneCode.GDCoinObjects1});
gdjs.Game_32SceneCode.eventsList1 = function(runtimeScene) {
{

let elseEventsChainSatisfied = false;

{


elseEventsChainSatisfied = false;
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 1);
}
if (isConditionTrue_0) {
gdjs.copyArray(gdjs.Game_32SceneCode.GDPlayerObjects1, gdjs.Game_32SceneCode.GDPlayerObjects2);

{for(var i = 0, len = gdjs.Game_32SceneCode.GDPlayerObjects2.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDPlayerObjects2[i].setColor("255;110;110");
}
}
elseEventsChainSatisfied = true;
}

}


{


if (!elseEventsChainSatisfied) {
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 2);
}
if (!elseEventsChainSatisfied && isConditionTrue_0) {
gdjs.copyArray(gdjs.Game_32SceneCode.GDPlayerObjects1, gdjs.Game_32SceneCode.GDPlayerObjects2);

{for(var i = 0, len = gdjs.Game_32SceneCode.GDPlayerObjects2.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDPlayerObjects2[i].setColor("255;190;70");
}
}
elseEventsChainSatisfied = true;
}
}

}


{


if (!elseEventsChainSatisfied) {
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 3);
}
if (!elseEventsChainSatisfied && isConditionTrue_0) {
gdjs.copyArray(gdjs.Game_32SceneCode.GDPlayerObjects1, gdjs.Game_32SceneCode.GDPlayerObjects2);

{for(var i = 0, len = gdjs.Game_32SceneCode.GDPlayerObjects2.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDPlayerObjects2[i].setColor("130;255;130");
}
}
elseEventsChainSatisfied = true;
}
}

}


{


if (!elseEventsChainSatisfied) {
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 4);
}
if (!elseEventsChainSatisfied && isConditionTrue_0) {
gdjs.copyArray(gdjs.Game_32SceneCode.GDPlayerObjects1, gdjs.Game_32SceneCode.GDPlayerObjects2);

{for(var i = 0, len = gdjs.Game_32SceneCode.GDPlayerObjects2.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDPlayerObjects2[i].setColor("110;190;255");
}
}
elseEventsChainSatisfied = true;
}
}

}


{


if (!elseEventsChainSatisfied) {
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 5);
}
if (!elseEventsChainSatisfied && isConditionTrue_0) {
gdjs.copyArray(gdjs.Game_32SceneCode.GDPlayerObjects1, gdjs.Game_32SceneCode.GDPlayerObjects2);

{for(var i = 0, len = gdjs.Game_32SceneCode.GDPlayerObjects2.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDPlayerObjects2[i].setColor("205;130;255");
}
}
elseEventsChainSatisfied = true;
}
}

}


{


if (!elseEventsChainSatisfied) {
let isConditionTrue_0 = false;
if (!elseEventsChainSatisfied) {
gdjs.copyArray(gdjs.Game_32SceneCode.GDPlayerObjects1, gdjs.Game_32SceneCode.GDPlayerObjects2);

{runtimeScene.getScene().getVariables().getFromIndex(0).setNumber(0);
}
{for(var i = 0, len = gdjs.Game_32SceneCode.GDPlayerObjects2.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDPlayerObjects2[i].setColor("255;255;255");
}
}
elseEventsChainSatisfied = true;
}
}

}


{


let isConditionTrue_0 = false;
{
/* Reuse gdjs.Game_32SceneCode.GDCoinObjects1 */
{for(var i = 0, len = gdjs.Game_32SceneCode.GDCoinObjects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDCoinObjects1[i].deleteFromScene(runtimeScene);
}
}
}

}

}

};gdjs.Game_32SceneCode.eventsList2 = function(runtimeScene) {

{

gdjs.Game_32SceneCode.GDGameOverDialogObjects2.length = 0;


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{gdjs.Game_32SceneCode.GDGameOverDialogObjects2_1final.length = 0;
let isConditionTrue_1 = false;
isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("GameOverDialog"), gdjs.Game_32SceneCode.GDGameOverDialogObjects3);
for (var i = 0, k = 0, l = gdjs.Game_32SceneCode.GDGameOverDialogObjects3.length;i<l;++i) {
    if ( gdjs.Game_32SceneCode.GDGameOverDialogObjects3[i].IsRestartClicked(null) ) {
        isConditionTrue_1 = true;
        gdjs.Game_32SceneCode.GDGameOverDialogObjects3[k] = gdjs.Game_32SceneCode.GDGameOverDialogObjects3[i];
        ++k;
    }
}
gdjs.Game_32SceneCode.GDGameOverDialogObjects3.length = k;
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
    for (let j = 0, jLen = gdjs.Game_32SceneCode.GDGameOverDialogObjects3.length; j < jLen ; ++j) {
        if ( gdjs.Game_32SceneCode.GDGameOverDialogObjects2_1final.indexOf(gdjs.Game_32SceneCode.GDGameOverDialogObjects3[j]) === -1 )
            gdjs.Game_32SceneCode.GDGameOverDialogObjects2_1final.push(gdjs.Game_32SceneCode.GDGameOverDialogObjects3[j]);
    }
}
}
{
isConditionTrue_1 = gdjs.evtTools.input.wasKeyJustPressed(runtimeScene, "Return");
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
gdjs.copyArray(gdjs.Game_32SceneCode.GDGameOverDialogObjects2_1final, gdjs.Game_32SceneCode.GDGameOverDialogObjects2);
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, gdjs.evtTools.runtimeScene.getSceneName(runtimeScene), false);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("GameOverDialog"), gdjs.Game_32SceneCode.GDGameOverDialogObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Game_32SceneCode.GDGameOverDialogObjects1.length;i<l;++i) {
    if ( gdjs.Game_32SceneCode.GDGameOverDialogObjects1[i].IsBackClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.Game_32SceneCode.GDGameOverDialogObjects1[k] = gdjs.Game_32SceneCode.GDGameOverDialogObjects1[i];
        ++k;
    }
}
gdjs.Game_32SceneCode.GDGameOverDialogObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Menu", false);
}
}

}


};gdjs.Game_32SceneCode.eventsList3 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Game_32SceneCode.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Game_32SceneCode.GDPlayerObjects1.length;i<l;++i) {
    if ( gdjs.Game_32SceneCode.GDPlayerObjects1[i].getBehavior("PlatformerObject").isFalling() ) {
        isConditionTrue_0 = true;
        gdjs.Game_32SceneCode.GDPlayerObjects1[k] = gdjs.Game_32SceneCode.GDPlayerObjects1[i];
        ++k;
    }
}
gdjs.Game_32SceneCode.GDPlayerObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Game_32SceneCode.GDPlayerObjects1 */
{for(var i = 0, len = gdjs.Game_32SceneCode.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDPlayerObjects1[i].getBehavior("PlatformerObject").setCanJump();
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{let isConditionTrue_1 = false;
isConditionTrue_0 = false;
{
isConditionTrue_1 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Space");
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
isConditionTrue_1 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
}
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = !runtimeScene.getScene().getVariables().getFromIndex(1).getAsBoolean();
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("HintText"), gdjs.Game_32SceneCode.GDHintTextObjects1);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Game_32SceneCode.GDPlayerObjects1);
{for(var i = 0, len = gdjs.Game_32SceneCode.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDPlayerObjects1[i].getBehavior("PlatformerObject").simulateControl("Jump");
}
}
{for(var i = 0, len = gdjs.Game_32SceneCode.GDHintTextObjects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDHintTextObjects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimeScale(runtimeScene) == 1;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = !runtimeScene.getScene().getVariables().getFromIndex(1).getAsBoolean();
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Background"), gdjs.Game_32SceneCode.GDBackgroundObjects1);
gdjs.copyArray(runtimeScene.getObjects("Boundary"), gdjs.Game_32SceneCode.GDBoundaryObjects1);
gdjs.copyArray(runtimeScene.getObjects("Cloud"), gdjs.Game_32SceneCode.GDCloudObjects1);
gdjs.copyArray(runtimeScene.getObjects("Coin"), gdjs.Game_32SceneCode.GDCoinObjects1);
gdjs.copyArray(runtimeScene.getObjects("DecorBirdOrange"), gdjs.Game_32SceneCode.GDDecorBirdOrangeObjects1);
gdjs.copyArray(runtimeScene.getObjects("DecorBirdPink"), gdjs.Game_32SceneCode.GDDecorBirdPinkObjects1);
gdjs.copyArray(runtimeScene.getObjects("DecorBirdPurple"), gdjs.Game_32SceneCode.GDDecorBirdPurpleObjects1);
gdjs.copyArray(runtimeScene.getObjects("DecorBirdTeal"), gdjs.Game_32SceneCode.GDDecorBirdTealObjects1);
{for(var i = 0, len = gdjs.Game_32SceneCode.GDCoinObjects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDCoinObjects1[i].setX(gdjs.Game_32SceneCode.GDCoinObjects1[i].getX() - (5));
}
}
{for(var i = 0, len = gdjs.Game_32SceneCode.GDDecorBirdPinkObjects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDDecorBirdPinkObjects1[i].setX(gdjs.Game_32SceneCode.GDDecorBirdPinkObjects1[i].getX() - (1));
}
}
{for(var i = 0, len = gdjs.Game_32SceneCode.GDDecorBirdTealObjects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDDecorBirdTealObjects1[i].setX(gdjs.Game_32SceneCode.GDDecorBirdTealObjects1[i].getX() - (1));
}
}
{for(var i = 0, len = gdjs.Game_32SceneCode.GDDecorBirdPurpleObjects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDDecorBirdPurpleObjects1[i].setX(gdjs.Game_32SceneCode.GDDecorBirdPurpleObjects1[i].getX() - (1));
}
}
{for(var i = 0, len = gdjs.Game_32SceneCode.GDDecorBirdOrangeObjects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDDecorBirdOrangeObjects1[i].setX(gdjs.Game_32SceneCode.GDDecorBirdOrangeObjects1[i].getX() - (1));
}
}
{for(var i = 0, len = gdjs.Game_32SceneCode.GDCloudObjects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDCloudObjects1[i].setX(gdjs.Game_32SceneCode.GDCloudObjects1[i].getX() - (2));
}
}
{for(var i = 0, len = gdjs.Game_32SceneCode.GDBackgroundObjects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDBackgroundObjects1[i].setXOffset(gdjs.evtTools.runtimeScene.getTimeFromStartInSeconds(runtimeScene) * 100);
}
}
{for(var i = 0, len = gdjs.Game_32SceneCode.GDBoundaryObjects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDBoundaryObjects1[i].setXOffset(gdjs.evtTools.runtimeScene.getTimeFromStartInSeconds(runtimeScene) * 150);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Boundary"), gdjs.Game_32SceneCode.GDBoundaryObjects1);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Game_32SceneCode.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDPlayerObjects1Objects, gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDBoundaryObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = !runtimeScene.getScene().getVariables().getFromIndex(1).getAsBoolean();
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.Game_32SceneCode.GDPlayerObjects1 */
{runtimeScene.getScene().getVariables().getFromIndex(1).setBoolean(true);
}
{for(var i = 0, len = gdjs.Game_32SceneCode.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDPlayerObjects1[i].activateBehavior("PlatformerObject", false);
}
}
{gdjs.evtTools.sound.playSound(runtimeScene, "assets/Collision.wav", false, 90, gdjs.randomFloatInRange(0.7, 0.9));
}
{for(var i = 0, len = gdjs.Game_32SceneCode.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDPlayerObjects1[i].getBehavior("ShakeObject_PositionAngle").ShakeObject_PositionAngle(2, gdjs.randomWithStep(-5, 5, 10), gdjs.randomWithStep(-5, 5, 10), gdjs.randomWithStep(-5, 5, 10), 0.025, false, null);
}
}

{ //Subevents
gdjs.Game_32SceneCode.eventsList0(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Coin"), gdjs.Game_32SceneCode.GDCoinObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Game_32SceneCode.GDCoinObjects1.length;i<l;++i) {
    if ( gdjs.Game_32SceneCode.GDCoinObjects1[i].getAABBRight() < 0 ) {
        isConditionTrue_0 = true;
        gdjs.Game_32SceneCode.GDCoinObjects1[k] = gdjs.Game_32SceneCode.GDCoinObjects1[i];
        ++k;
    }
}
gdjs.Game_32SceneCode.GDCoinObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = !runtimeScene.getScene().getVariables().getFromIndex(1).getAsBoolean();
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.Game_32SceneCode.GDCoinObjects1 */
{for(var i = 0, len = gdjs.Game_32SceneCode.GDCoinObjects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDCoinObjects1[i].setX(1400 + gdjs.randomInRange(0, 500));
}
}
{for(var i = 0, len = gdjs.Game_32SceneCode.GDCoinObjects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDCoinObjects1[i].setY(gdjs.randomInRange(110, 600));
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Game_32SceneCode.GDPlayerObjects1);
gdjs.copyArray(runtimeScene.getObjects("ScoreCounter"), gdjs.Game_32SceneCode.GDScoreCounterObjects1);
{for(var i = 0, len = gdjs.Game_32SceneCode.GDScoreCounterObjects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDScoreCounterObjects1[i].SetScore(0, null);
}
}
{for(var i = 0, len = gdjs.Game_32SceneCode.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDPlayerObjects1[i].setColor("255;255;255");
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.storage.elementExistsInJSONFile("Save", "BestScore");
}
if (isConditionTrue_0) {
{gdjs.evtTools.storage.readNumberFromJSONFile("Save", "BestScore", runtimeScene, runtimeScene.getGame().getVariables().getFromIndex(0));
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Coin"), gdjs.Game_32SceneCode.GDCoinObjects1);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Game_32SceneCode.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDPlayerObjects1Objects, gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDCoinObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = !runtimeScene.getScene().getVariables().getFromIndex(1).getAsBoolean();
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("ScoreCounter"), gdjs.Game_32SceneCode.GDScoreCounterObjects1);
{runtimeScene.getScene().getVariables().getFromIndex(2).add(10);
}
{for(var i = 0, len = gdjs.Game_32SceneCode.GDScoreCounterObjects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDScoreCounterObjects1[i].SetScore(runtimeScene.getScene().getVariables().getFromIndex(2).getAsNumber(), null);
}
}
{gdjs.evtTools.sound.playSound(runtimeScene, "assets/Collision.wav", false, 40, 1.6);
}
{runtimeScene.getScene().getVariables().getFromIndex(0).add(1);
}

{ //Subevents
gdjs.Game_32SceneCode.eventsList1(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("DecorBirdPink"), gdjs.Game_32SceneCode.GDDecorBirdPinkObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Game_32SceneCode.GDDecorBirdPinkObjects1.length;i<l;++i) {
    if ( gdjs.Game_32SceneCode.GDDecorBirdPinkObjects1[i].getAABBRight() < 0 ) {
        isConditionTrue_0 = true;
        gdjs.Game_32SceneCode.GDDecorBirdPinkObjects1[k] = gdjs.Game_32SceneCode.GDDecorBirdPinkObjects1[i];
        ++k;
    }
}
gdjs.Game_32SceneCode.GDDecorBirdPinkObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = !runtimeScene.getScene().getVariables().getFromIndex(1).getAsBoolean();
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.Game_32SceneCode.GDDecorBirdPinkObjects1 */
{for(var i = 0, len = gdjs.Game_32SceneCode.GDDecorBirdPinkObjects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDDecorBirdPinkObjects1[i].setX(1400 + gdjs.randomInRange(0, 400));
}
}
{for(var i = 0, len = gdjs.Game_32SceneCode.GDDecorBirdPinkObjects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDDecorBirdPinkObjects1[i].setY(gdjs.randomInRange(80, 560));
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("DecorBirdTeal"), gdjs.Game_32SceneCode.GDDecorBirdTealObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Game_32SceneCode.GDDecorBirdTealObjects1.length;i<l;++i) {
    if ( gdjs.Game_32SceneCode.GDDecorBirdTealObjects1[i].getAABBRight() < 0 ) {
        isConditionTrue_0 = true;
        gdjs.Game_32SceneCode.GDDecorBirdTealObjects1[k] = gdjs.Game_32SceneCode.GDDecorBirdTealObjects1[i];
        ++k;
    }
}
gdjs.Game_32SceneCode.GDDecorBirdTealObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = !runtimeScene.getScene().getVariables().getFromIndex(1).getAsBoolean();
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.Game_32SceneCode.GDDecorBirdTealObjects1 */
{for(var i = 0, len = gdjs.Game_32SceneCode.GDDecorBirdTealObjects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDDecorBirdTealObjects1[i].setX(1400 + gdjs.randomInRange(0, 400));
}
}
{for(var i = 0, len = gdjs.Game_32SceneCode.GDDecorBirdTealObjects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDDecorBirdTealObjects1[i].setY(gdjs.randomInRange(80, 560));
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("DecorBirdPurple"), gdjs.Game_32SceneCode.GDDecorBirdPurpleObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Game_32SceneCode.GDDecorBirdPurpleObjects1.length;i<l;++i) {
    if ( gdjs.Game_32SceneCode.GDDecorBirdPurpleObjects1[i].getAABBRight() < 0 ) {
        isConditionTrue_0 = true;
        gdjs.Game_32SceneCode.GDDecorBirdPurpleObjects1[k] = gdjs.Game_32SceneCode.GDDecorBirdPurpleObjects1[i];
        ++k;
    }
}
gdjs.Game_32SceneCode.GDDecorBirdPurpleObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = !runtimeScene.getScene().getVariables().getFromIndex(1).getAsBoolean();
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.Game_32SceneCode.GDDecorBirdPurpleObjects1 */
{for(var i = 0, len = gdjs.Game_32SceneCode.GDDecorBirdPurpleObjects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDDecorBirdPurpleObjects1[i].setX(1400 + gdjs.randomInRange(0, 400));
}
}
{for(var i = 0, len = gdjs.Game_32SceneCode.GDDecorBirdPurpleObjects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDDecorBirdPurpleObjects1[i].setY(gdjs.randomInRange(80, 560));
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("DecorBirdOrange"), gdjs.Game_32SceneCode.GDDecorBirdOrangeObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Game_32SceneCode.GDDecorBirdOrangeObjects1.length;i<l;++i) {
    if ( gdjs.Game_32SceneCode.GDDecorBirdOrangeObjects1[i].getAABBRight() < 0 ) {
        isConditionTrue_0 = true;
        gdjs.Game_32SceneCode.GDDecorBirdOrangeObjects1[k] = gdjs.Game_32SceneCode.GDDecorBirdOrangeObjects1[i];
        ++k;
    }
}
gdjs.Game_32SceneCode.GDDecorBirdOrangeObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = !runtimeScene.getScene().getVariables().getFromIndex(1).getAsBoolean();
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.Game_32SceneCode.GDDecorBirdOrangeObjects1 */
{for(var i = 0, len = gdjs.Game_32SceneCode.GDDecorBirdOrangeObjects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDDecorBirdOrangeObjects1[i].setX(1400 + gdjs.randomInRange(0, 400));
}
}
{for(var i = 0, len = gdjs.Game_32SceneCode.GDDecorBirdOrangeObjects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDDecorBirdOrangeObjects1[i].setY(gdjs.randomInRange(80, 560));
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Cloud"), gdjs.Game_32SceneCode.GDCloudObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Game_32SceneCode.GDCloudObjects1.length;i<l;++i) {
    if ( gdjs.Game_32SceneCode.GDCloudObjects1[i].getAABBRight() < 0 ) {
        isConditionTrue_0 = true;
        gdjs.Game_32SceneCode.GDCloudObjects1[k] = gdjs.Game_32SceneCode.GDCloudObjects1[i];
        ++k;
    }
}
gdjs.Game_32SceneCode.GDCloudObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = !runtimeScene.getScene().getVariables().getFromIndex(1).getAsBoolean();
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.Game_32SceneCode.GDCloudObjects1 */
{for(var i = 0, len = gdjs.Game_32SceneCode.GDCloudObjects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDCloudObjects1[i].setX(1400 + gdjs.randomInRange(0, 400));
}
}
{for(var i = 0, len = gdjs.Game_32SceneCode.GDCloudObjects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDCloudObjects1[i].setY(gdjs.randomInRange(40, 200));
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(1).getAsBoolean();
}
if (isConditionTrue_0) {

{ //Subevents
gdjs.Game_32SceneCode.eventsList2(runtimeScene);} //End of subevents
}

}


};

gdjs.Game_32SceneCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.Game_32SceneCode.GDPlayerObjects1.length = 0;
gdjs.Game_32SceneCode.GDPlayerObjects2.length = 0;
gdjs.Game_32SceneCode.GDPlayerObjects3.length = 0;
gdjs.Game_32SceneCode.GDBackgroundObjects1.length = 0;
gdjs.Game_32SceneCode.GDBackgroundObjects2.length = 0;
gdjs.Game_32SceneCode.GDBackgroundObjects3.length = 0;
gdjs.Game_32SceneCode.GDBoundaryObjects1.length = 0;
gdjs.Game_32SceneCode.GDBoundaryObjects2.length = 0;
gdjs.Game_32SceneCode.GDBoundaryObjects3.length = 0;
gdjs.Game_32SceneCode.GDCoinObjects1.length = 0;
gdjs.Game_32SceneCode.GDCoinObjects2.length = 0;
gdjs.Game_32SceneCode.GDCoinObjects3.length = 0;
gdjs.Game_32SceneCode.GDDecorBirdPinkObjects1.length = 0;
gdjs.Game_32SceneCode.GDDecorBirdPinkObjects2.length = 0;
gdjs.Game_32SceneCode.GDDecorBirdPinkObjects3.length = 0;
gdjs.Game_32SceneCode.GDDecorBirdTealObjects1.length = 0;
gdjs.Game_32SceneCode.GDDecorBirdTealObjects2.length = 0;
gdjs.Game_32SceneCode.GDDecorBirdTealObjects3.length = 0;
gdjs.Game_32SceneCode.GDDecorBirdPurpleObjects1.length = 0;
gdjs.Game_32SceneCode.GDDecorBirdPurpleObjects2.length = 0;
gdjs.Game_32SceneCode.GDDecorBirdPurpleObjects3.length = 0;
gdjs.Game_32SceneCode.GDDecorBirdOrangeObjects1.length = 0;
gdjs.Game_32SceneCode.GDDecorBirdOrangeObjects2.length = 0;
gdjs.Game_32SceneCode.GDDecorBirdOrangeObjects3.length = 0;
gdjs.Game_32SceneCode.GDCloudObjects1.length = 0;
gdjs.Game_32SceneCode.GDCloudObjects2.length = 0;
gdjs.Game_32SceneCode.GDCloudObjects3.length = 0;
gdjs.Game_32SceneCode.GDScoreCounterObjects1.length = 0;
gdjs.Game_32SceneCode.GDScoreCounterObjects2.length = 0;
gdjs.Game_32SceneCode.GDScoreCounterObjects3.length = 0;
gdjs.Game_32SceneCode.GDGameOverDialogObjects1.length = 0;
gdjs.Game_32SceneCode.GDGameOverDialogObjects2.length = 0;
gdjs.Game_32SceneCode.GDGameOverDialogObjects3.length = 0;
gdjs.Game_32SceneCode.GDTitleTextObjects1.length = 0;
gdjs.Game_32SceneCode.GDTitleTextObjects2.length = 0;
gdjs.Game_32SceneCode.GDTitleTextObjects3.length = 0;
gdjs.Game_32SceneCode.GDHintTextObjects1.length = 0;
gdjs.Game_32SceneCode.GDHintTextObjects2.length = 0;
gdjs.Game_32SceneCode.GDHintTextObjects3.length = 0;
gdjs.Game_32SceneCode.GDSkyBackgroundObjects1.length = 0;
gdjs.Game_32SceneCode.GDSkyBackgroundObjects2.length = 0;
gdjs.Game_32SceneCode.GDSkyBackgroundObjects3.length = 0;

gdjs.Game_32SceneCode.eventsList3(runtimeScene);
gdjs.Game_32SceneCode.GDPlayerObjects1.length = 0;
gdjs.Game_32SceneCode.GDPlayerObjects2.length = 0;
gdjs.Game_32SceneCode.GDPlayerObjects3.length = 0;
gdjs.Game_32SceneCode.GDBackgroundObjects1.length = 0;
gdjs.Game_32SceneCode.GDBackgroundObjects2.length = 0;
gdjs.Game_32SceneCode.GDBackgroundObjects3.length = 0;
gdjs.Game_32SceneCode.GDBoundaryObjects1.length = 0;
gdjs.Game_32SceneCode.GDBoundaryObjects2.length = 0;
gdjs.Game_32SceneCode.GDBoundaryObjects3.length = 0;
gdjs.Game_32SceneCode.GDCoinObjects1.length = 0;
gdjs.Game_32SceneCode.GDCoinObjects2.length = 0;
gdjs.Game_32SceneCode.GDCoinObjects3.length = 0;
gdjs.Game_32SceneCode.GDDecorBirdPinkObjects1.length = 0;
gdjs.Game_32SceneCode.GDDecorBirdPinkObjects2.length = 0;
gdjs.Game_32SceneCode.GDDecorBirdPinkObjects3.length = 0;
gdjs.Game_32SceneCode.GDDecorBirdTealObjects1.length = 0;
gdjs.Game_32SceneCode.GDDecorBirdTealObjects2.length = 0;
gdjs.Game_32SceneCode.GDDecorBirdTealObjects3.length = 0;
gdjs.Game_32SceneCode.GDDecorBirdPurpleObjects1.length = 0;
gdjs.Game_32SceneCode.GDDecorBirdPurpleObjects2.length = 0;
gdjs.Game_32SceneCode.GDDecorBirdPurpleObjects3.length = 0;
gdjs.Game_32SceneCode.GDDecorBirdOrangeObjects1.length = 0;
gdjs.Game_32SceneCode.GDDecorBirdOrangeObjects2.length = 0;
gdjs.Game_32SceneCode.GDDecorBirdOrangeObjects3.length = 0;
gdjs.Game_32SceneCode.GDCloudObjects1.length = 0;
gdjs.Game_32SceneCode.GDCloudObjects2.length = 0;
gdjs.Game_32SceneCode.GDCloudObjects3.length = 0;
gdjs.Game_32SceneCode.GDScoreCounterObjects1.length = 0;
gdjs.Game_32SceneCode.GDScoreCounterObjects2.length = 0;
gdjs.Game_32SceneCode.GDScoreCounterObjects3.length = 0;
gdjs.Game_32SceneCode.GDGameOverDialogObjects1.length = 0;
gdjs.Game_32SceneCode.GDGameOverDialogObjects2.length = 0;
gdjs.Game_32SceneCode.GDGameOverDialogObjects3.length = 0;
gdjs.Game_32SceneCode.GDTitleTextObjects1.length = 0;
gdjs.Game_32SceneCode.GDTitleTextObjects2.length = 0;
gdjs.Game_32SceneCode.GDTitleTextObjects3.length = 0;
gdjs.Game_32SceneCode.GDHintTextObjects1.length = 0;
gdjs.Game_32SceneCode.GDHintTextObjects2.length = 0;
gdjs.Game_32SceneCode.GDHintTextObjects3.length = 0;
gdjs.Game_32SceneCode.GDSkyBackgroundObjects1.length = 0;
gdjs.Game_32SceneCode.GDSkyBackgroundObjects2.length = 0;
gdjs.Game_32SceneCode.GDSkyBackgroundObjects3.length = 0;


return;

}

gdjs['Game_32SceneCode'] = gdjs.Game_32SceneCode;
