gdjs.MenuCode = {};
gdjs.MenuCode.localVariables = [];
gdjs.MenuCode.idToCallbackMap = new Map();
gdjs.MenuCode.GDStartButtonObjects1_1final = [];

gdjs.MenuCode.GDSkyBackgroundObjects1= [];
gdjs.MenuCode.GDSkyBackgroundObjects2= [];
gdjs.MenuCode.GDDecorBirdPinkObjects1= [];
gdjs.MenuCode.GDDecorBirdPinkObjects2= [];
gdjs.MenuCode.GDDecorBirdTealObjects1= [];
gdjs.MenuCode.GDDecorBirdTealObjects2= [];
gdjs.MenuCode.GDDecorBirdPurpleObjects1= [];
gdjs.MenuCode.GDDecorBirdPurpleObjects2= [];
gdjs.MenuCode.GDDecorBirdOrangeObjects1= [];
gdjs.MenuCode.GDDecorBirdOrangeObjects2= [];
gdjs.MenuCode.GDCloudObjects1= [];
gdjs.MenuCode.GDCloudObjects2= [];
gdjs.MenuCode.GDStartButtonObjects1= [];
gdjs.MenuCode.GDStartButtonObjects2= [];
gdjs.MenuCode.GDTitleTextObjects1= [];
gdjs.MenuCode.GDTitleTextObjects2= [];
gdjs.MenuCode.GDSubtitleTextObjects1= [];
gdjs.MenuCode.GDSubtitleTextObjects2= [];
gdjs.MenuCode.GDBestTextObjects1= [];
gdjs.MenuCode.GDBestTextObjects2= [];


gdjs.MenuCode.eventsList0 = function(runtimeScene) {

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


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("BestText"), gdjs.MenuCode.GDBestTextObjects1);
gdjs.copyArray(runtimeScene.getObjects("StartButton"), gdjs.MenuCode.GDStartButtonObjects1);
{for(var i = 0, len = gdjs.MenuCode.GDStartButtonObjects1.length ;i < len;++i) {
    gdjs.MenuCode.GDStartButtonObjects1[i].SetLabelTextOp("Start", null);
}
}
{for(var i = 0, len = gdjs.MenuCode.GDBestTextObjects1.length ;i < len;++i) {
    gdjs.MenuCode.GDBestTextObjects1[i].getBehavior("Text").setText("Best: " + gdjs.evtTools.common.toString(runtimeScene.getGame().getVariables().getFromIndex(0).getAsNumber()));
}
}
}

}


{

gdjs.MenuCode.GDStartButtonObjects1.length = 0;


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{gdjs.MenuCode.GDStartButtonObjects1_1final.length = 0;
let isConditionTrue_1 = false;
isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("StartButton"), gdjs.MenuCode.GDStartButtonObjects2);
for (var i = 0, k = 0, l = gdjs.MenuCode.GDStartButtonObjects2.length;i<l;++i) {
    if ( gdjs.MenuCode.GDStartButtonObjects2[i].IsClicked(null) ) {
        isConditionTrue_1 = true;
        gdjs.MenuCode.GDStartButtonObjects2[k] = gdjs.MenuCode.GDStartButtonObjects2[i];
        ++k;
    }
}
gdjs.MenuCode.GDStartButtonObjects2.length = k;
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
    for (let j = 0, jLen = gdjs.MenuCode.GDStartButtonObjects2.length; j < jLen ; ++j) {
        if ( gdjs.MenuCode.GDStartButtonObjects1_1final.indexOf(gdjs.MenuCode.GDStartButtonObjects2[j]) === -1 )
            gdjs.MenuCode.GDStartButtonObjects1_1final.push(gdjs.MenuCode.GDStartButtonObjects2[j]);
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
isConditionTrue_1 = gdjs.evtTools.input.wasKeyJustPressed(runtimeScene, "Space");
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
gdjs.copyArray(gdjs.MenuCode.GDStartButtonObjects1_1final, gdjs.MenuCode.GDStartButtonObjects1);
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Game Scene", false);
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("Cloud"), gdjs.MenuCode.GDCloudObjects1);
gdjs.copyArray(runtimeScene.getObjects("DecorBirdOrange"), gdjs.MenuCode.GDDecorBirdOrangeObjects1);
gdjs.copyArray(runtimeScene.getObjects("DecorBirdPink"), gdjs.MenuCode.GDDecorBirdPinkObjects1);
gdjs.copyArray(runtimeScene.getObjects("DecorBirdPurple"), gdjs.MenuCode.GDDecorBirdPurpleObjects1);
gdjs.copyArray(runtimeScene.getObjects("DecorBirdTeal"), gdjs.MenuCode.GDDecorBirdTealObjects1);
{for(var i = 0, len = gdjs.MenuCode.GDDecorBirdPinkObjects1.length ;i < len;++i) {
    gdjs.MenuCode.GDDecorBirdPinkObjects1[i].setX(gdjs.MenuCode.GDDecorBirdPinkObjects1[i].getX() - (1));
}
}
{for(var i = 0, len = gdjs.MenuCode.GDDecorBirdTealObjects1.length ;i < len;++i) {
    gdjs.MenuCode.GDDecorBirdTealObjects1[i].setX(gdjs.MenuCode.GDDecorBirdTealObjects1[i].getX() - (1));
}
}
{for(var i = 0, len = gdjs.MenuCode.GDDecorBirdPurpleObjects1.length ;i < len;++i) {
    gdjs.MenuCode.GDDecorBirdPurpleObjects1[i].setX(gdjs.MenuCode.GDDecorBirdPurpleObjects1[i].getX() - (1));
}
}
{for(var i = 0, len = gdjs.MenuCode.GDDecorBirdOrangeObjects1.length ;i < len;++i) {
    gdjs.MenuCode.GDDecorBirdOrangeObjects1[i].setX(gdjs.MenuCode.GDDecorBirdOrangeObjects1[i].getX() - (1));
}
}
{for(var i = 0, len = gdjs.MenuCode.GDCloudObjects1.length ;i < len;++i) {
    gdjs.MenuCode.GDCloudObjects1[i].setX(gdjs.MenuCode.GDCloudObjects1[i].getX() - (1));
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("DecorBirdPink"), gdjs.MenuCode.GDDecorBirdPinkObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.MenuCode.GDDecorBirdPinkObjects1.length;i<l;++i) {
    if ( gdjs.MenuCode.GDDecorBirdPinkObjects1[i].getAABBRight() < 0 ) {
        isConditionTrue_0 = true;
        gdjs.MenuCode.GDDecorBirdPinkObjects1[k] = gdjs.MenuCode.GDDecorBirdPinkObjects1[i];
        ++k;
    }
}
gdjs.MenuCode.GDDecorBirdPinkObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.MenuCode.GDDecorBirdPinkObjects1 */
{for(var i = 0, len = gdjs.MenuCode.GDDecorBirdPinkObjects1.length ;i < len;++i) {
    gdjs.MenuCode.GDDecorBirdPinkObjects1[i].setX(1400 + gdjs.randomInRange(0, 300));
}
}
{for(var i = 0, len = gdjs.MenuCode.GDDecorBirdPinkObjects1.length ;i < len;++i) {
    gdjs.MenuCode.GDDecorBirdPinkObjects1[i].setY(gdjs.randomInRange(100, 600));
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("DecorBirdTeal"), gdjs.MenuCode.GDDecorBirdTealObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.MenuCode.GDDecorBirdTealObjects1.length;i<l;++i) {
    if ( gdjs.MenuCode.GDDecorBirdTealObjects1[i].getAABBRight() < 0 ) {
        isConditionTrue_0 = true;
        gdjs.MenuCode.GDDecorBirdTealObjects1[k] = gdjs.MenuCode.GDDecorBirdTealObjects1[i];
        ++k;
    }
}
gdjs.MenuCode.GDDecorBirdTealObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.MenuCode.GDDecorBirdTealObjects1 */
{for(var i = 0, len = gdjs.MenuCode.GDDecorBirdTealObjects1.length ;i < len;++i) {
    gdjs.MenuCode.GDDecorBirdTealObjects1[i].setX(1400 + gdjs.randomInRange(0, 300));
}
}
{for(var i = 0, len = gdjs.MenuCode.GDDecorBirdTealObjects1.length ;i < len;++i) {
    gdjs.MenuCode.GDDecorBirdTealObjects1[i].setY(gdjs.randomInRange(100, 600));
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("DecorBirdPurple"), gdjs.MenuCode.GDDecorBirdPurpleObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.MenuCode.GDDecorBirdPurpleObjects1.length;i<l;++i) {
    if ( gdjs.MenuCode.GDDecorBirdPurpleObjects1[i].getAABBRight() < 0 ) {
        isConditionTrue_0 = true;
        gdjs.MenuCode.GDDecorBirdPurpleObjects1[k] = gdjs.MenuCode.GDDecorBirdPurpleObjects1[i];
        ++k;
    }
}
gdjs.MenuCode.GDDecorBirdPurpleObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.MenuCode.GDDecorBirdPurpleObjects1 */
{for(var i = 0, len = gdjs.MenuCode.GDDecorBirdPurpleObjects1.length ;i < len;++i) {
    gdjs.MenuCode.GDDecorBirdPurpleObjects1[i].setX(1400 + gdjs.randomInRange(0, 300));
}
}
{for(var i = 0, len = gdjs.MenuCode.GDDecorBirdPurpleObjects1.length ;i < len;++i) {
    gdjs.MenuCode.GDDecorBirdPurpleObjects1[i].setY(gdjs.randomInRange(100, 600));
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("DecorBirdOrange"), gdjs.MenuCode.GDDecorBirdOrangeObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.MenuCode.GDDecorBirdOrangeObjects1.length;i<l;++i) {
    if ( gdjs.MenuCode.GDDecorBirdOrangeObjects1[i].getAABBRight() < 0 ) {
        isConditionTrue_0 = true;
        gdjs.MenuCode.GDDecorBirdOrangeObjects1[k] = gdjs.MenuCode.GDDecorBirdOrangeObjects1[i];
        ++k;
    }
}
gdjs.MenuCode.GDDecorBirdOrangeObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.MenuCode.GDDecorBirdOrangeObjects1 */
{for(var i = 0, len = gdjs.MenuCode.GDDecorBirdOrangeObjects1.length ;i < len;++i) {
    gdjs.MenuCode.GDDecorBirdOrangeObjects1[i].setX(1400 + gdjs.randomInRange(0, 300));
}
}
{for(var i = 0, len = gdjs.MenuCode.GDDecorBirdOrangeObjects1.length ;i < len;++i) {
    gdjs.MenuCode.GDDecorBirdOrangeObjects1[i].setY(gdjs.randomInRange(100, 600));
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Cloud"), gdjs.MenuCode.GDCloudObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.MenuCode.GDCloudObjects1.length;i<l;++i) {
    if ( gdjs.MenuCode.GDCloudObjects1[i].getAABBRight() < 0 ) {
        isConditionTrue_0 = true;
        gdjs.MenuCode.GDCloudObjects1[k] = gdjs.MenuCode.GDCloudObjects1[i];
        ++k;
    }
}
gdjs.MenuCode.GDCloudObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.MenuCode.GDCloudObjects1 */
{for(var i = 0, len = gdjs.MenuCode.GDCloudObjects1.length ;i < len;++i) {
    gdjs.MenuCode.GDCloudObjects1[i].setX(1400 + gdjs.randomInRange(0, 300));
}
}
{for(var i = 0, len = gdjs.MenuCode.GDCloudObjects1.length ;i < len;++i) {
    gdjs.MenuCode.GDCloudObjects1[i].setY(gdjs.randomInRange(40, 200));
}
}
}

}


};

gdjs.MenuCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.MenuCode.GDSkyBackgroundObjects1.length = 0;
gdjs.MenuCode.GDSkyBackgroundObjects2.length = 0;
gdjs.MenuCode.GDDecorBirdPinkObjects1.length = 0;
gdjs.MenuCode.GDDecorBirdPinkObjects2.length = 0;
gdjs.MenuCode.GDDecorBirdTealObjects1.length = 0;
gdjs.MenuCode.GDDecorBirdTealObjects2.length = 0;
gdjs.MenuCode.GDDecorBirdPurpleObjects1.length = 0;
gdjs.MenuCode.GDDecorBirdPurpleObjects2.length = 0;
gdjs.MenuCode.GDDecorBirdOrangeObjects1.length = 0;
gdjs.MenuCode.GDDecorBirdOrangeObjects2.length = 0;
gdjs.MenuCode.GDCloudObjects1.length = 0;
gdjs.MenuCode.GDCloudObjects2.length = 0;
gdjs.MenuCode.GDStartButtonObjects1.length = 0;
gdjs.MenuCode.GDStartButtonObjects2.length = 0;
gdjs.MenuCode.GDTitleTextObjects1.length = 0;
gdjs.MenuCode.GDTitleTextObjects2.length = 0;
gdjs.MenuCode.GDSubtitleTextObjects1.length = 0;
gdjs.MenuCode.GDSubtitleTextObjects2.length = 0;
gdjs.MenuCode.GDBestTextObjects1.length = 0;
gdjs.MenuCode.GDBestTextObjects2.length = 0;

gdjs.MenuCode.eventsList0(runtimeScene);
gdjs.MenuCode.GDSkyBackgroundObjects1.length = 0;
gdjs.MenuCode.GDSkyBackgroundObjects2.length = 0;
gdjs.MenuCode.GDDecorBirdPinkObjects1.length = 0;
gdjs.MenuCode.GDDecorBirdPinkObjects2.length = 0;
gdjs.MenuCode.GDDecorBirdTealObjects1.length = 0;
gdjs.MenuCode.GDDecorBirdTealObjects2.length = 0;
gdjs.MenuCode.GDDecorBirdPurpleObjects1.length = 0;
gdjs.MenuCode.GDDecorBirdPurpleObjects2.length = 0;
gdjs.MenuCode.GDDecorBirdOrangeObjects1.length = 0;
gdjs.MenuCode.GDDecorBirdOrangeObjects2.length = 0;
gdjs.MenuCode.GDCloudObjects1.length = 0;
gdjs.MenuCode.GDCloudObjects2.length = 0;
gdjs.MenuCode.GDStartButtonObjects1.length = 0;
gdjs.MenuCode.GDStartButtonObjects2.length = 0;
gdjs.MenuCode.GDTitleTextObjects1.length = 0;
gdjs.MenuCode.GDTitleTextObjects2.length = 0;
gdjs.MenuCode.GDSubtitleTextObjects1.length = 0;
gdjs.MenuCode.GDSubtitleTextObjects2.length = 0;
gdjs.MenuCode.GDBestTextObjects1.length = 0;
gdjs.MenuCode.GDBestTextObjects2.length = 0;


return;

}

gdjs['MenuCode'] = gdjs.MenuCode;
