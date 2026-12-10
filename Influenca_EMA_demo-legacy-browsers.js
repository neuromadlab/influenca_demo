/*************************** 
 * Influenca_Ema_Demo *
 ***************************/


// store info about the experiment session:
let expName = 'Influenca_EMA_demo';  // from the Builder filename that created this script
let expInfo = {
    'participant': '',
};
let PILOTING = util.getUrlParameters().has('__pilotToken');

// Start code blocks for 'Before Experiment'
// Run 'Before Experiment' code from setupCode
// Declaration of all global variables
// ----------------------------------------------------------------------------------------------------------

var introductionText, flagCircleSizeLeft, flagCircleSizeRight, mobile_device, used_device;
var score_n, round_n, level_n, nTrials, sceneSetupSheet, stimulusType;
var scenes_list, notepadImage_list, scoreboardImage_list, syringeTypeSheet_list, stimulusType_list;
var currentNotepadImage, currentScoreboardImage, currentSyringeTypeSheetPath, currentStimulusType;
var emptySyringes_list, fullSyringes_list, syringeColor_list, planet_list, planetColor_list, planetCounter;
var pathogen_list, rewardImageSize;
var nSyringes, nPlanets, leftSyringeIndex, rightSyringeIndex, count, leftFullSyringeImage, rightFullSyringeImage, leftEmptySyringeImage, rightEmptySyringeImage, leftSyringeColor, rightSyringeColor, leftPlanetIndex, rightPlanetIndex, leftPlanetImage, rightPlanetImage, leftPlanetColor, rightPlanetColor;
var currentTrial;
var leftSyringe_clicked, rightSyringe_clicked;
var correctChoicesList;
var rewardBgColor, correctCure, leftCuredInt, rightCuredInt, leftCuredNum, rightCuredNum;
var leftFeedbackImage, rightFeedbackImage, correctColor, currentCorrectCure;
var previousCorrectCure, trialText, leftProbability, rightProbability, scoreBoardText;
var correctlyDone, choice_name;
var allProbabilities, antiProbabilities;
var randomSceneFactor, scene_n, backgroundPath;
var window_height, window_width, xrange, yrange, size_xy;
var notepad_xy_ratio, scoreboard_yx_ratio;
var existing_participants, session_n;
var goodRun, totalCount, step, count, differences,totalDifferences, meanDifferences;
var alreadyPlayed, neverPlayed, cond_key, cond_touch;
var languageChoice;
var score_text, round_text1, round_text2, level_text, gallery_text, continueText, playText, endingStatement, beginningStatement;
var intro1, intro2, intro3, intro4, intro5, intro6, intro7, intro8, intro9, intro10;
var galleryText, galleriePath,endGameText, endGameTextBoxPosition, endGameButtonPosition;
var scoreboardAdjustingSizeX, scoreboardAdjustingSizeY, scoreboardAdjustingX, scoreboardAdjustingY, notepadAdjustingX;
var coinCircleSize, circleColor, score_endText;
var currentDate, currentDay, currentTime, timesPlayed, lastDayPlayed, lastTimePlayed, canPlay, cantPlay, cantPlayReason, cantPlayReasonText;
var session_number, minutes_formatFixed, timeToWait, experimenter_mode, trialsSheet, session_data;

//Assigning values to all time-restriction variables for the first playthrough
// ----------------------------------------------------------------------------------------------------------

lastDayPlayed = [0, 0, 0];
lastTimePlayed = "never before played";
timesPlayed = 0;
canPlay = 1;
cantPlay = 0;
cantPlayReason = "none";

//Which device (mobile vs. desktop) is currently being used?
// ----------------------------------------------------------------------------------------------------------

/*if(/(android|bb\d+|meego).+mobile|avantgo|bada\/|blackberry|blazer|compal|elaine|fennec|hiptop|iemobile|ip(hone|od)|ipad|iris|kindle|Android|Silk|lge |maemo|midp|mmp|netfront|opera m(ob|in)i|palm( os)?|phone|p(ixi|re)\/|plucker|pocket|psp|series(4|6)0|symbian|treo|up\.(browser|link)|vodafone|wap|windows (ce|phone)|xda|xiino/i.test(navigator.userAgent) 
  || /1207|6310|6590|3gso|4thp|50[1-6]i|770s|802s|a wa|abac|ac(er|oo|s\-)|ai(ko|rn)|al(av|ca|co)|amoi|an(ex|ny|yw)|aptu|ar(ch|go)|as(te|us)|attw|au(di|\-m|r |s )|avan|be(ck|ll|nq)|bi(lb|rd)|bl(ac|az)|br(e|v)w|bumb|bw\-(n|u)|c55\/|capi|ccwa|cdm\-|cell|chtm|cldc|cmd\-|co(mp|nd)|craw|da(it|ll|ng)|dbte|dc\-s|devi|dica|dmob|do(c|p)o|ds(12|\-d)|el(49|ai)|em(l2|ul)|er(ic|k0)|esl8|ez([4-7]0|os|wa|ze)|fetc|fly(\-|_)|g1 u|g560|gene|gf\-5|g\-mo|go(\.w|od)|gr(ad|un)|haie|hcit|hd\-(m|p|t)|hei\-|hi(pt|ta)|hp( i|ip)|hs\-c|ht(c(\-| |_|a|g|p|s|t)|tp)|hu(aw|tc)|i\-(20|go|ma)|i230|iac( |\-|\/)|ibro|idea|ig01|ikom|im1k|inno|ipaq|iris|ja(t|v)a|jbro|jemu|jigs|kddi|keji|kgt( |\/)|klon|kpt |kwc\-|kyo(c|k)|le(no|xi)|lg( g|\/(k|l|u)|50|54|\-[a-w])|libw|lynx|m1\-w|m3ga|m50\/|ma(te|ui|xo)|mc(01|21|ca)|m\-cr|me(rc|ri)|mi(o8|oa|ts)|mmef|mo(01|02|bi|de|do|t(\-| |o|v)|zz)|mt(50|p1|v )|mwbp|mywa|n10[0-2]|n20[2-3]|n30(0|2)|n50(0|2|5)|n7(0(0|1)|10)|ne((c|m)\-|on|tf|wf|wg|wt)|nok(6|i)|nzph|o2im|op(ti|wv)|oran|owg1|p800|pan(a|d|t)|pdxg|pg(13|\-([1-8]|c))|phil|pire|pl(ay|uc)|pn\-2|po(ck|rt|se)|prox|psio|pt\-g|qa\-a|qc(07|12|21|32|60|\-[2-7]|i\-)|qtek|r380|r600|raks|rim9|ro(ve|zo)|s55\/|sa(ge|ma|mm|ms|ny|va)|sc(01|h\-|oo|p\-)|sdk\/|se(c(\-|0|1)|47|mc|nd|ri)|sgh\-|shar|sie(\-|m)|sk\-0|sl(45|id)|sm(al|ar|b3|it|t5)|so(ft|ny)|sp(01|h\-|v\-|v )|sy(01|mb)|t2(18|50)|t6(00|10|18)|ta(gt|lk)|tcl\-|tdg\-|tel(i|m)|tim\-|t\-mo|to(pl|sh)|ts(70|m\-|m3|m5)|tx\-9|up(\.b|g1|si)|utst|v400|v750|veri|vi(rg|te)|vk(40|5[0-3]|\-v)|vm40|voda|vulc|vx(52|53|60|61|70|80|81|83|85|98)|w3c(\-| )|webc|whit|wi(g |nc|nw)|wmlb|wonu|x700|yas\-|your|zeto|zte\-/i.test(navigator.userAgent.substr(0,4))) { 
    mobile_device = true;
    used_device = "mobile"
}else{
  mobile_device = false;
  used_device = "desktop"
}

//use keys for desktop and touch for mobile device
cond_key = !mobile_device;
cond_touch = mobile_device;
*/

//Function for the random selection of an item from an item list using probabilities from a weights list
//input: items (list), weights (list)
//output: randomly selected item
// ----------------------------------------------------------------------------------------------------------


function weighted_random(items, weights) {
    var i;
    for (i = 1; i < weights.length; i++)
        weights[i] += weights[i - 1];
    var random = Math.random() * weights[weights.length - 1];
    for (i = 0; i < weights.length; i++)
        if (weights[i] > random)
            break;
    return items[i];
}

//Function for using Box-Muller transform to generate a pair of normally distributed random numbers
//output: pair of normally distributed random numbers
// ----------------------------------------------------------------------------------------------------------


function boxMullerTransform() {
    const u1 = Math.random();
    const u2 = Math.random();
    const z0 = Math.sqrt(-2.0 * Math.log(u1)) * Math.cos(2.0 * Math.PI * u2);
    const z1 = Math.sqrt(-2.0 * Math.log(u1)) * Math.sin(2.0 * Math.PI * u2);
    return { z0, z1 };
}

//Function to generate a normally distributed random number from mean and std using Box-Muller transform
//input: mean and standarddeviation
//output: normally distributed random number
// ----------------------------------------------------------------------------------------------------------


function getNormallyDistributedRandomNumber(mean, stddev) {
    const { z0, _ } = boxMullerTransform();
    return z0 * stddev + mean;
}


let author = "Paul Jung";





// init psychoJS:
const psychoJS = new PsychoJS({
  debug: true
});

// open window:
psychoJS.openWindow({
  fullscr: false,
  color: new util.Color([1.0, 1.0, 1.0]),
  units: 'height',
  waitBlanking: true,
  backgroundImage: '',
  backgroundFit: 'none',
});
// schedule the experiment:
psychoJS.schedule(psychoJS.gui.DlgFromDict({
  dictionary: expInfo,
  title: expName
}));

const flowScheduler = new Scheduler(psychoJS);
const dialogCancelScheduler = new Scheduler(psychoJS);
psychoJS.scheduleCondition(function() { return (psychoJS.gui.dialogComponent.button === 'OK'); },flowScheduler, dialogCancelScheduler);

// flowScheduler gets run if the participants presses OK
flowScheduler.add(updateInfo); // add timeStamp
flowScheduler.add(experimentInit);
flowScheduler.add(shelf_extractRoutineBegin());
flowScheduler.add(shelf_extractRoutineEachFrame());
flowScheduler.add(shelf_extractRoutineEnd());
flowScheduler.add(initializingRoutineBegin());
flowScheduler.add(initializingRoutineEachFrame());
flowScheduler.add(initializingRoutineEnd());
const chooseTheLanguageLoopScheduler = new Scheduler(psychoJS);
flowScheduler.add(chooseTheLanguageLoopBegin(chooseTheLanguageLoopScheduler));
flowScheduler.add(chooseTheLanguageLoopScheduler);
flowScheduler.add(chooseTheLanguageLoopEnd);



flowScheduler.add(textAssignmentRoutineBegin());
flowScheduler.add(textAssignmentRoutineEachFrame());
flowScheduler.add(textAssignmentRoutineEnd());
const sendingMessageLoopScheduler = new Scheduler(psychoJS);
flowScheduler.add(sendingMessageLoopBegin(sendingMessageLoopScheduler));
flowScheduler.add(sendingMessageLoopScheduler);
flowScheduler.add(sendingMessageLoopEnd);


flowScheduler.add(global_varsRoutineBegin());
flowScheduler.add(global_varsRoutineEachFrame());
flowScheduler.add(global_varsRoutineEnd());
flowScheduler.add(device_selectionRoutineBegin());
flowScheduler.add(device_selectionRoutineEachFrame());
flowScheduler.add(device_selectionRoutineEnd());
flowScheduler.add(mobileLandscapeRoutineBegin());
flowScheduler.add(mobileLandscapeRoutineEachFrame());
flowScheduler.add(mobileLandscapeRoutineEnd());
const instructionReadLoopLoopScheduler = new Scheduler(psychoJS);
flowScheduler.add(instructionReadLoopLoopBegin(instructionReadLoopLoopScheduler));
flowScheduler.add(instructionReadLoopLoopScheduler);
flowScheduler.add(instructionReadLoopLoopEnd);


flowScheduler.add(emaInstructionsRoutineBegin());
flowScheduler.add(emaInstructionsRoutineEachFrame());
flowScheduler.add(emaInstructionsRoutineEnd());
const questionloopLoopScheduler = new Scheduler(psychoJS);
flowScheduler.add(questionloopLoopBegin(questionloopLoopScheduler));
flowScheduler.add(questionloopLoopScheduler);
flowScheduler.add(questionloopLoopEnd);















const gameplayLoopScheduler = new Scheduler(psychoJS);
flowScheduler.add(gameplayLoopBegin(gameplayLoopScheduler));
flowScheduler.add(gameplayLoopScheduler);
flowScheduler.add(gameplayLoopEnd);









































flowScheduler.add(savingDataRoutineBegin());
flowScheduler.add(savingDataRoutineEachFrame());
flowScheduler.add(savingDataRoutineEnd());
flowScheduler.add(quitPsychoJS, '', true);

// quit if user presses Cancel in dialog box:
dialogCancelScheduler.add(quitPsychoJS, '', false);

psychoJS.start({
  expName: expName,
  expInfo: expInfo,
  resources: [
    // resources:
    {'name': 'stimuli/instructions.xlsx', 'path': 'stimuli/instructions.xlsx'},
    {'name': 'stimuli/VAS_items_BON009.xlsx', 'path': 'stimuli/VAS_items_BON009.xlsx'},
    {'name': 'resources/variable_sheets/general_setup_sheetPathogen_Test.xlsx', 'path': 'resources/variable_sheets/general_setup_sheetPathogen_Test.xlsx'},
    {'name': 'resources/notepad_1.png', 'path': 'resources/notepad_1.png'},
    {'name': 'resources/scoreboard_lab_1.png', 'path': 'resources/scoreboard_lab_1.png'},
    {'name': 'resources/variable_sheets/lab1_syringes.xlsx', 'path': 'resources/variable_sheets/lab1_syringes.xlsx'},
    {'name': 'resources/syringe_lab_1_full_1.png', 'path': 'resources/syringe_lab_1_full_1.png'},
    {'name': 'resources/syringe_lab_1_empty_1.png', 'path': 'resources/syringe_lab_1_empty_1.png'},
    {'name': 'resources/syringe_lab_1_full_2.png', 'path': 'resources/syringe_lab_1_full_2.png'},
    {'name': 'resources/syringe_lab_1_empty_2.png', 'path': 'resources/syringe_lab_1_empty_2.png'},
    {'name': 'resources/syringe_lab_1_full_3.png', 'path': 'resources/syringe_lab_1_full_3.png'},
    {'name': 'resources/syringe_lab_1_empty_3.png', 'path': 'resources/syringe_lab_1_empty_3.png'},
    {'name': 'resources/syringe_lab_1_full_4.png', 'path': 'resources/syringe_lab_1_full_4.png'},
    {'name': 'resources/syringe_lab_1_empty_4.png', 'path': 'resources/syringe_lab_1_empty_4.png'},
    {'name': 'resources/syringe_lab_1_full_5.png', 'path': 'resources/syringe_lab_1_full_5.png'},
    {'name': 'resources/syringe_lab_1_empty_5.png', 'path': 'resources/syringe_lab_1_empty_5.png'},
    {'name': 'resources/syringe_lab_1_full_6.png', 'path': 'resources/syringe_lab_1_full_6.png'},
    {'name': 'resources/syringe_lab_1_empty_6.png', 'path': 'resources/syringe_lab_1_empty_6.png'},
    {'name': 'resources/variable_sheets/lab2_syringes.xlsx', 'path': 'resources/variable_sheets/lab2_syringes.xlsx'},
    {'name': 'resources/variable_sheets/lab3_syringes.xlsx', 'path': 'resources/variable_sheets/lab3_syringes.xlsx'},
    {'name': 'resources/variable_sheets/lab4_syringes.xlsx', 'path': 'resources/variable_sheets/lab4_syringes.xlsx'},
    {'name': 'resources/variable_sheets/lab5_syringes.xlsx', 'path': 'resources/variable_sheets/lab5_syringes.xlsx'},
    {'name': 'resources/notepad_space.png', 'path': 'resources/notepad_space.png'},
    {'name': 'resources/scoreboard_space_1.png', 'path': 'resources/scoreboard_space_1.png'},
    {'name': 'resources/variable_sheets/lab1_planets.xlsx', 'path': 'resources/variable_sheets/lab1_planets.xlsx'},
    {'name': 'resources/variable_sheets/lab2_planets.xlsx', 'path': 'resources/variable_sheets/lab2_planets.xlsx'},
    {'name': 'resources/variable_sheets/lab3_planets.xlsx', 'path': 'resources/variable_sheets/lab3_planets.xlsx'},
    {'name': 'resources/variable_sheets/lab4_planets.xlsx', 'path': 'resources/variable_sheets/lab4_planets.xlsx'},
    {'name': 'resources/variable_sheets/lab5_planets.xlsx', 'path': 'resources/variable_sheets/lab5_planets.xlsx'},
    {'name': 'resources/variable_sheets/outputSheet.xlsx', 'path': 'resources/variable_sheets/outputSheet.xlsx'},
    {'name': 'resources/alternative_screen2.png', 'path': 'resources/alternative_screen2.png'},
    {'name': 'default.png', 'path': 'https://pavlovia.org/assets/default/default.png'},
    {'name': 'resources/Language_Images/germany_flag.png', 'path': 'resources/Language_Images/germany_flag.png'},
    {'name': 'resources/Language_Images/uk_flag.png', 'path': 'resources/Language_Images/uk_flag.png'},
    {'name': 'buttons/laptop.png', 'path': 'buttons/laptop.png'},
    {'name': 'buttons/smartphone.png', 'path': 'buttons/smartphone.png'},
    {'name': 'buttons/tablet.png', 'path': 'buttons/tablet.png'},
    {'name': 'buttons/tilt_phone.png', 'path': 'buttons/tilt_phone.png'},
    {'name': 'resources/Introduction_English/info_button_normal.png', 'path': 'resources/Introduction_English/info_button_normal.png'},
    {'name': 'resources/Introduction_English/TitleScreen.png', 'path': 'resources/Introduction_English/TitleScreen.png'},
    {'name': 'resources/Introduction_English/info_button_pressed.png', 'path': 'resources/Introduction_English/info_button_pressed.png'},
    {'name': 'resources/coin.png', 'path': 'resources/coin.png'},
    {'name': 'resources/Introduction_German/Intro_german_1_space.png', 'path': 'resources/Introduction_German/Intro_german_1_space.png'},
    {'name': 'resources/Introduction_German/Intro_german_2_space.png', 'path': 'resources/Introduction_German/Intro_german_2_space.png'},
    {'name': 'resources/Introduction_German/Intro_german_3_space.png', 'path': 'resources/Introduction_German/Intro_german_3_space.png'},
    {'name': 'resources/Introduction_German/Intro_german_4_space.png', 'path': 'resources/Introduction_German/Intro_german_4_space.png'},
    {'name': 'resources/Introduction_English/Intro_English_1_space.png', 'path': 'resources/Introduction_English/Intro_English_1_space.png'},
    {'name': 'resources/Introduction_English/Intro_English_2_space.png', 'path': 'resources/Introduction_English/Intro_English_2_space.png'},
    {'name': 'resources/Introduction_English/Intro_English_3_space.png', 'path': 'resources/Introduction_English/Intro_English_3_space.png'},
    {'name': 'resources/Introduction_English/Intro_English_4_space.png', 'path': 'resources/Introduction_English/Intro_English_4_space.png'},
    {'name': 'resources/variable_sheets/general_setup_sheetPathogen_Test.xlsx', 'path': 'resources/variable_sheets/general_setup_sheetPathogen_Test.xlsx'},
    {'name': 'resources/variable_sheets/lab1_syringes.xlsx', 'path': 'resources/variable_sheets/lab1_syringes.xlsx'},
    {'name': 'resources/variable_sheets/lab2_syringes.xlsx', 'path': 'resources/variable_sheets/lab2_syringes.xlsx'},
    {'name': 'resources/variable_sheets/lab3_syringes.xlsx', 'path': 'resources/variable_sheets/lab3_syringes.xlsx'},
    {'name': 'resources/variable_sheets/lab4_syringes.xlsx', 'path': 'resources/variable_sheets/lab4_syringes.xlsx'},
    {'name': 'resources/variable_sheets/lab5_syringes.xlsx', 'path': 'resources/variable_sheets/lab5_syringes.xlsx'},
    {'name': 'resources/variable_sheets/lab1_planets.xlsx', 'path': 'resources/variable_sheets/lab1_planets.xlsx'},
    {'name': 'resources/variable_sheets/lab2_planets.xlsx', 'path': 'resources/variable_sheets/lab2_planets.xlsx'},
    {'name': 'resources/variable_sheets/lab3_planets.xlsx', 'path': 'resources/variable_sheets/lab3_planets.xlsx'},
    {'name': 'resources/variable_sheets/lab4_planets.xlsx', 'path': 'resources/variable_sheets/lab4_planets.xlsx'},
    {'name': 'resources/variable_sheets/lab5_planets.xlsx', 'path': 'resources/variable_sheets/lab5_planets.xlsx'},
    {'name': 'resources/variable_sheets/general_setup_sheet.xlsx', 'path': 'resources/variable_sheets/general_setup_sheet.xlsx'},
    {'name': 'resources/variable_sheets/general_setup_sheet_planetTest.xlsx', 'path': 'resources/variable_sheets/general_setup_sheet_planetTest.xlsx'},
    {'name': 'resources/cookie.png', 'path': 'resources/cookie.png'},
    {'name': 'resources/gallery_background_food.png', 'path': 'resources/gallery_background_food.png'},
    {'name': 'resources/gallery_food_active.png', 'path': 'resources/gallery_food_active.png'},
    {'name': 'resources/gallery_food_inactive.png', 'path': 'resources/gallery_food_inactive.png'},
    {'name': 'resources/notepad_space.png', 'path': 'resources/notepad_space.png'},
    {'name': 'resources/scoreboard_space_1.png', 'path': 'resources/scoreboard_space_1.png'},
    {'name': 'resources/Introduction_German/Intro_german_1.png', 'path': 'resources/Introduction_German/Intro_german_1.png'},
    {'name': 'resources/Introduction_German/Intro_german_2.png', 'path': 'resources/Introduction_German/Intro_german_2.png'},
    {'name': 'resources/Introduction_German/Intro_german_3.png', 'path': 'resources/Introduction_German/Intro_german_3.png'},
    {'name': 'resources/Introduction_German/Intro_german_4.png', 'path': 'resources/Introduction_German/Intro_german_4.png'},
    {'name': 'resources/Introduction_German/Intro_german_5.png', 'path': 'resources/Introduction_German/Intro_german_5.png'},
    {'name': 'resources/Introduction_German/Intro_german_6.png', 'path': 'resources/Introduction_German/Intro_german_6.png'},
    {'name': 'resources/Introduction_German/Intro_german_7.png', 'path': 'resources/Introduction_German/Intro_german_7.png'},
    {'name': 'resources/Introduction_German/Intro_german_8.png', 'path': 'resources/Introduction_German/Intro_german_8.png'},
    {'name': 'resources/Introduction_German/Intro_german_9.png', 'path': 'resources/Introduction_German/Intro_german_9.png'},
    {'name': 'resources/Introduction_German/Intro_german_10.png', 'path': 'resources/Introduction_German/Intro_german_10.png'},
    {'name': 'resources/Introduction_German/Intro_german_11.png', 'path': 'resources/Introduction_German/Intro_german_11.png'},
    {'name': 'resources/Introduction_English/Intro_English_1.png', 'path': 'resources/Introduction_English/Intro_English_1.png'},
    {'name': 'resources/Introduction_English/Intro_English_2.png', 'path': 'resources/Introduction_English/Intro_English_2.png'},
    {'name': 'resources/Introduction_English/Intro_English_3.png', 'path': 'resources/Introduction_English/Intro_English_3.png'},
    {'name': 'resources/Introduction_English/Intro_English_4.jpg', 'path': 'resources/Introduction_English/Intro_English_4.jpg'},
    {'name': 'resources/Introduction_English/Intro_English_5.jpg', 'path': 'resources/Introduction_English/Intro_English_5.jpg'},
    {'name': 'resources/Introduction_English/Intro_English_6.jpg', 'path': 'resources/Introduction_English/Intro_English_6.jpg'},
    {'name': 'resources/Introduction_English/Intro_English_7.jpg', 'path': 'resources/Introduction_English/Intro_English_7.jpg'},
    {'name': 'resources/Introduction_English/Intro_English_8.png', 'path': 'resources/Introduction_English/Intro_English_8.png'},
    {'name': 'resources/Introduction_English/Intro_english_9.png', 'path': 'resources/Introduction_English/Intro_english_9.png'},
    {'name': 'resources/Introduction_English/Intro_English_10.png', 'path': 'resources/Introduction_English/Intro_English_10.png'},
    {'name': 'resources/Introduction_English/Intro_English_11.png', 'path': 'resources/Introduction_English/Intro_English_11.png'},
    {'name': 'resources/Introduction_English/TitleScreen.png', 'path': 'resources/Introduction_English/TitleScreen.png'},
    {'name': 'stimuli/BON008_influenca_end_DE.txt', 'path': 'stimuli/BON008_influenca_end_DE.txt'},
    {'name': 'stimuli/BON008_influenca_end_EN.txt', 'path': 'stimuli/BON008_influenca_end_EN.txt'},
    {'name': 'stimuli/BON008_pavlovia_participant_information_EN.txt', 'path': 'stimuli/BON008_pavlovia_participant_information_EN.txt'},
    {'name': 'stimuli/BON008_pavlovia_participant_information_DE.txt', 'path': 'stimuli/BON008_pavlovia_participant_information_DE.txt'},
    {'name': 'stimuli/after_firstSession.xlsx', 'path': 'stimuli/after_firstSession.xlsx'},
    {'name': 'stimuli/VAS_items_BON009.xlsx', 'path': 'stimuli/VAS_items_BON009.xlsx'},
    {'name': 'resources/variable_sheets/ExperimenterOutputSheet.xlsx', 'path': 'resources/variable_sheets/ExperimenterOutputSheet.xlsx'},
    {'name': 'resources/variable_sheets/lab1_syringes.xlsx', 'path': 'resources/variable_sheets/lab1_syringes.xlsx'},
    {'name': 'resources/variable_sheets/lab2_syringes.xlsx', 'path': 'resources/variable_sheets/lab2_syringes.xlsx'},
    {'name': 'resources/variable_sheets/lab3_syringes.xlsx', 'path': 'resources/variable_sheets/lab3_syringes.xlsx'},
    {'name': 'resources/variable_sheets/lab4_syringes.xlsx', 'path': 'resources/variable_sheets/lab4_syringes.xlsx'},
    {'name': 'resources/variable_sheets/lab5_syringes.xlsx', 'path': 'resources/variable_sheets/lab5_syringes.xlsx'},
    {'name': 'resources/variable_sheets/outputSheet.xlsx', 'path': 'resources/variable_sheets/outputSheet.xlsx'},
    {'name': 'resources/variable_sheets/pathogenSheet.xlsx', 'path': 'resources/variable_sheets/pathogenSheet.xlsx'},
    {'name': 'resources/alternative_screen2.png', 'path': 'resources/alternative_screen2.png'},
    {'name': 'resources/coin.png', 'path': 'resources/coin.png'},
    {'name': 'resources/correct.png', 'path': 'resources/correct.png'},
    {'name': 'resources/lab_background_1.png', 'path': 'resources/lab_background_1.png'},
    {'name': 'resources/lab_background_2.png', 'path': 'resources/lab_background_2.png'},
    {'name': 'resources/lab_background_3.png', 'path': 'resources/lab_background_3.png'},
    {'name': 'resources/notepad_1.png', 'path': 'resources/notepad_1.png'},
    {'name': 'resources/scoreboard_lab_1.png', 'path': 'resources/scoreboard_lab_1.png'},
    {'name': 'resources/syringe_lab_1_empty_1.png', 'path': 'resources/syringe_lab_1_empty_1.png'},
    {'name': 'resources/syringe_lab_1_empty_2.png', 'path': 'resources/syringe_lab_1_empty_2.png'},
    {'name': 'resources/syringe_lab_1_empty_3.png', 'path': 'resources/syringe_lab_1_empty_3.png'},
    {'name': 'resources/syringe_lab_1_empty_4.png', 'path': 'resources/syringe_lab_1_empty_4.png'},
    {'name': 'resources/syringe_lab_1_empty_5.png', 'path': 'resources/syringe_lab_1_empty_5.png'},
    {'name': 'resources/syringe_lab_1_empty_6.png', 'path': 'resources/syringe_lab_1_empty_6.png'},
    {'name': 'resources/syringe_lab_1_full_1.png', 'path': 'resources/syringe_lab_1_full_1.png'},
    {'name': 'resources/syringe_lab_1_full_2.png', 'path': 'resources/syringe_lab_1_full_2.png'},
    {'name': 'resources/syringe_lab_1_full_3.png', 'path': 'resources/syringe_lab_1_full_3.png'},
    {'name': 'resources/syringe_lab_1_full_4.png', 'path': 'resources/syringe_lab_1_full_4.png'},
    {'name': 'resources/syringe_lab_1_full_5.png', 'path': 'resources/syringe_lab_1_full_5.png'},
    {'name': 'resources/syringe_lab_1_full_6.png', 'path': 'resources/syringe_lab_1_full_6.png'},
    {'name': 'resources/wrong.png', 'path': 'resources/wrong.png'},
    {'name': 'resources/variable_sheets/general_setup_sheet.xlsx', 'path': 'resources/variable_sheets/general_setup_sheet.xlsx'},
    {'name': 'resources/variable_sheets/outputSheet.xlsx', 'path': 'resources/variable_sheets/outputSheet.xlsx'},
    {'name': 'resources/variable_sheets/pathogenSheet.xlsx', 'path': 'resources/variable_sheets/pathogenSheet.xlsx'},
    {'name': 'resources/Language_Images/germany_flag.png', 'path': 'resources/Language_Images/germany_flag.png'},
    {'name': 'resources/Language_Images/uk_flag.png', 'path': 'resources/Language_Images/uk_flag.png'},
    {'name': 'resources/Introduction_German/info_button_normal.png', 'path': 'resources/Introduction_German/info_button_normal.png'},
    {'name': 'resources/Introduction_English/info_button_normal.png', 'path': 'resources/Introduction_English/info_button_normal.png'},
    {'name': 'resources/Introduction_English/info_button_pressed.png', 'path': 'resources/Introduction_English/info_button_pressed.png'},
    {'name': 'resources/Introduction_English/Intro_English_1.png', 'path': 'resources/Introduction_English/Intro_English_1.png'},
    {'name': 'resources/Introduction_English/Intro_English_2.png', 'path': 'resources/Introduction_English/Intro_English_2.png'},
    {'name': 'resources/Introduction_English/Intro_English_3.png', 'path': 'resources/Introduction_English/Intro_English_3.png'},
    {'name': 'resources/Introduction_English/Intro_English_4.jpg', 'path': 'resources/Introduction_English/Intro_English_4.jpg'},
    {'name': 'resources/Introduction_English/Intro_English_5.jpg', 'path': 'resources/Introduction_English/Intro_English_5.jpg'},
    {'name': 'resources/Introduction_English/Intro_English_6.jpg', 'path': 'resources/Introduction_English/Intro_English_6.jpg'},
    {'name': 'resources/Introduction_English/Intro_English_7.jpg', 'path': 'resources/Introduction_English/Intro_English_7.jpg'},
    {'name': 'resources/Introduction_English/Intro_English_8.png', 'path': 'resources/Introduction_English/Intro_English_8.png'},
    {'name': 'resources/Introduction_English/Intro_english_9.png', 'path': 'resources/Introduction_English/Intro_english_9.png'},
    {'name': 'resources/Introduction_English/Intro_English_10.png', 'path': 'resources/Introduction_English/Intro_English_10.png'},
    {'name': 'resources/Introduction_English/TitleScreen.png', 'path': 'resources/Introduction_English/TitleScreen.png'},
    {'name': 'resources/Gallerie/Score_0.png', 'path': 'resources/Gallerie/Score_0.png'},
    {'name': 'resources/Gallerie/Score_1.png', 'path': 'resources/Gallerie/Score_1.png'},
    {'name': 'resources/Gallerie/Score_2.png', 'path': 'resources/Gallerie/Score_2.png'},
    {'name': 'resources/Gallerie/Score_3.png', 'path': 'resources/Gallerie/Score_3.png'},
  ]
});

psychoJS.experimentLogger.setLevel(core.Logger.ServerLevel.EXP);


var currentLoop;
var frameDur;
async function updateInfo() {
  currentLoop = psychoJS.experiment;  // right now there are no loops
  expInfo['date'] = util.MonotonicClock.getDateStr();  // add a simple timestamp
  expInfo['expName'] = expName;
  expInfo['psychopyVersion'] = '2025.2.4';
  expInfo['OS'] = window.navigator.platform;


  // store frame rate of monitor if we can measure it successfully
  expInfo['frameRate'] = psychoJS.window.getActualFrameRate();
  if (typeof expInfo['frameRate'] !== 'undefined')
    frameDur = 1.0 / Math.round(expInfo['frameRate']);
  else
    frameDur = 1.0 / 60.0; // couldn't get a reliable measure so guess

  // add info from the URL:
  util.addInfoFromUrl(expInfo);
  

  
  psychoJS.experiment.dataFileName = (("." + "/") + `data/${expInfo["participant"]}_${expName}_${expInfo["date"]}`);
  psychoJS.experiment.field_separator = '\t';


  return Scheduler.Event.NEXT;
}


var shelf_extractClock;
var locationText;
var showLocation;
var doShelfExtract;
var neverPlayed;
var alreadyPlayed;
var session_n;
var score_n;
var food_ratings;
var existingParticipants;
var session_data;
var languageChoice;
var lastDayPlayed;
var lastTimePlayed;
var timesPlayed;
var textbox_location;
var initializingClock;
var round_n;
var session_number;
var scoreboardAdjustingSizeX;
var scoreboardAdjustingSizeY;
var scoreboardAdjustingX;
var scoreboardAdjustingY;
var notepadAdjustingX;
var level_n;
var notepad_xy_ratio;
var nTrials;
var allProbabilities;
var antiProbabilities;
var differences;
var goodRun;
var totalCount;
var currentDate;
var currentDay;
var currentTime;
var experimenter_mode;
var timeToWait;
var canPlay;
var cantPlay;
var cantPlayReason;
var chooseLanguageClock;
var emptyBackground;
var germanFlag;
var englishFlag;
var languageText;
var languageChoiceClick;
var languageClickedButtonClock;
var emptyBackground_2;
var circleFlag;
var circleFlag_2;
var germanFlag_2;
var englishFlag_2;
var languageText_2;
var textAssignmentClock;
var timingIssueClock;
var cantPlayReasonText;
var timingIssueDisplayDuration;
var emptyBackground_5;
var informationTextbox;
var global_varsClock;
var opacity1;
var opacity2;
var window_height;
var window_width;
var xrange;
var submitbutton_opacity;
var submitbuttonSize;
var submitbuttonXY;
var sliderW;
var sliderH;
var sliderY;
var anchorY;
var checkBox1x;
var checkBox2x;
var checkBox3x;
var checkBox4x;
var checkBox5x;
var checkBox6x;
var checkBox7x;
var checkBox8x;
var emaLabel1;
var emaLabel2;
var emaLabel3;
var emaLabel4;
var emaLabel5;
var emaLabel6;
var emaLabel7;
var emaLabel8;
var device_selectionClock;
var mobile_device;
var device;
var textbox_deviceselection;
var button_PC;
var button_smartphone;
var button_tablet;
var image_PC;
var image_smartphone;
var image_tablet;
var textbox_PC;
var textbox_smartphone;
var textbox_tablet;
var mouse_deviceselection;
var textbox_sourceicons;
var mobileLandscapeClock;
var requestLandscapeText;
var textbox_requestLandscape;
var image_tiltphone;
var textbox_sourcetilt;
var polygon_landscape;
var textbox_submitLandscape;
var mouse_landscape;
var load_instructionsClock;
var emaInstructionsClock;
var textbox_instructions;
var mouse_instructions;
var polygon_submitbutton;
var textbox_submitbutton;
var emaControllerClock;
var emaType;
var emaSkipNext;
var emaQuestion;
var emaResponse;
var emaType1Clock;
var ratingGiven;
var textbox_emaType1;
var slider_emaType1;
var textbox_emaType1LeftAnchor;
var textbox_emaType1RightAnchor;
var polygon_submitbuttonType1;
var textbox_submitbuttonType1;
var mouse_type1;
var emaType2Clock;
var textbox_emaType2;
var slider_emaType2;
var polygon_submitbuttonType2;
var textbox_submitbuttonType2;
var mouse_type2;
var textbox_emaType2Box1;
var textbox_emaType2Box2;
var textbox_emaType2Box3;
var textbox_emaType2Box4;
var textbox_emaType2Box5;
var textbox_emaType2Box6;
var textbox_emaType2Label1;
var textbox_emaType2Label2;
var textbox_emaType2Label3;
var textbox_emaType2Label4;
var textbox_emaType2Label5;
var textbox_emaType2Label6;
var emaType3Clock;
var type3sliderW;
var textbox_emaType3;
var slider_emaType3;
var polygon_submitbuttonType3;
var textbox_submitbuttonType3;
var mouse_type3;
var textbox_emaType3Box1;
var textbox_emaType3Box2;
var textbox_emaType3Label1;
var textbox_emaType3Label2;
var emaType4Clock;
var textbox_emaType4;
var slider_emaType4;
var textbox_emaType4LeftAnchor;
var textbox_emaType4RightAnchor;
var polygon_submitbuttonType4;
var textbox_submitbuttonType4;
var mouse_type4;
var emaSkipperClock;
var generalLoaderLoopClock;
var scenes_list;
var notepadImage_list;
var scoreboardImage_list;
var syringeTypeSheet_list;
var stimulusType_list;
var generalLoaderClock;
var syringeLoaderLoopClock;
var emptySyringes_list;
var fullSyringes_list;
var syringeColor_list;
var planet_list;
var planetColor_list;
var syringeLoaderClock;
var Rules1Clock;
var introductionScreen;
var continueButton1;
var continueTextBlock;
var continueClick_1;
var Rules2Clock;
var introductionScreen_2;
var continueButton2;
var continueTextBlock_2;
var continueClick_2;
var Rules3Clock;
var introductionScreen_3;
var continueButton3;
var continueTextBlock_3;
var continueClick_3;
var Rules4Clock;
var introductionScreen_4;
var continueButton4;
var continueTextBlock_4;
var continueClick_4;
var Rules5Clock;
var introductionScreen_5;
var continueButton5;
var continueTextBlock_5;
var continueClick_5;
var Rules6Clock;
var introductionScreen_6;
var continueButton6;
var continueTextBlock_6;
var continueClick_6;
var Rules7Clock;
var introductionScreen_7;
var continueButton7;
var continueTextBlock_7;
var continueClick_7;
var Rules8Clock;
var introductionScreen_8;
var continueButton8;
var continueTextBlock_8;
var continueClick_8;
var Rules9Clock;
var introductionScreen_9;
var continueButton9;
var continueTextBlock_9;
var continueClick_9;
var Rules10Clock;
var introductionScreen_10;
var continueButton10;
var continueTextBlock_10;
var continueClick_10;
var Rules11Clock;
var introductionScreen_11;
var continueButton10_2;
var continueTextBlock_11;
var continueClick_11;
var Rules1_spaceClock;
var introductionScreen_12;
var continueButton1_2;
var continueTextBlock_12;
var continueClick_12;
var Rules2_spaceClock;
var introductionScreen_13;
var continueButton2_2;
var continueTextBlock_13;
var continueClick_13;
var Rules3_spaceClock;
var introductionScreen_14;
var continueButton3_2;
var continueTextBlock_14;
var continueClick_14;
var Rules4_spaceClock;
var introductionScreen_15;
var continueButton4_2;
var continueTextBlock_15;
var continueClick_15;
var IntroductionClock;
var titleScreen;
var playButton;
var playTextBlock;
var playClick;
var IntroductionButtonPressedClock;
var titleScreen_2;
var playButton_2;
var playTextBlock_2;
var beginningScreenClock;
var emptyBackground_4;
var languageText_4;
var SetupTheSceneClock;
var backgroundImage;
var leftNotepad;
var rightNotepad;
var scoreboardImage;
var trialSetupClock;
var correctChoicesList;
var currentTrial;
var cond_key;
var cond_touch;
var rewardBackgroundCircle;
var leftSyringe;
var rightSyringe;
var leftNoteText;
var rightNoteText;
var scoreBoardTextbox;
var syringeChoice;
var keyChoice;
var trialFeedbackClock;
var rewardBackgroundCircle_2;
var leftSyringe_2;
var rightSyringe_2;
var leftNoteText_2;
var rightNoteText_2;
var scoreBoardTextbox_2;
var leftLabFeedback_2;
var rightLabFeedback_2;
var trialOutputClock;
var leftNotepad_3;
var rightNotepad_3;
var leftSyringe_5;
var rightSyringe_5;
var coinCircle_3;
var rewardImage_3;
var leftNoteText_4;
var rightNoteText_4;
var scoreBoardTextbox_5;
var endingScreenClock;
var emptyBackground_3;
var languageText_3;
var deleteTheSceneClock;
var endGameButtonPosition;
var endGameTextBoxPosition;
var gallery;
var galleryTextBox;
var endGameButton;
var endGameTextBox;
var lastClickofGame;
var savingDataClock;
var globalClock;
var routineTimer;
async function experimentInit() {
  // Initialize components for Routine "shelf_extract"
  shelf_extractClock = new util.Clock();
  console.log("Location: ", window.location.href);
  
  // prepare some vars
  locationText = "foobar supreme";
  showLocation = false; // flag to control if location shall be viewed
  doShelfExtract = true; // read data from shelf by default
  
  // determine if running locally, online-pilot or online-"running"
  if (window.location.href.includes("localhost")) { // local
      locationText = "LOCAL";
      showLocation = true;
      doShelfExtract = false; // using fix test-set for data
      
  } else if (window.location.href.includes("pilotToken")) { // online-pilot
      locationText = "PILOT";
      showLocation = true;
      doShelfExtract = true;
      
  } else { // online-"running"
      locationText = "Welcome Participant";
      showLocation = false;
      doShelfExtract = true; // read data from shelf
  }
  // First, some default values at first startup
  // ----------------------------------------------------------------------------------------------------------
  //show instructions and skip the alternative introduction screen
      neverPlayed = 1;
      alreadyPlayed = 0; 
      
      session_n = 1; 
      score_n = 0;
  
  
  //Accessing participant information from Pavlovia shelf
  // ----------------------------------------------------------------------------------------------------------
  
  if(doShelfExtract){
      //// Code component to extract information from the shelf:
      //// https://www.psychopy.org/online/shelf.html
  
      food_ratings = [];
      // get id's of all participants from shelf
      existingParticipants = await psychoJS.shelf.getDictionaryFieldNames({
          key: ["session_tracker"]});
      console.log(existingParticipants)
          
      // test if there is an entry for the current participant
      if(existingParticipants.includes(expInfo['participant'])){
          // if so, get his/her data and store in global variables
          session_data = await psychoJS.shelf.getDictionaryFieldValue({
              key: ["session_tracker"], 
              fieldName: expInfo['participant'], 
              defaultValue:'no sessions detected'})
          
          session_n = session_data[0] + 1; //raise session_n by 1 to start new level
          score_n = session_data[1]; 
          languageChoice = session_data[2];
          lastDayPlayed = session_data[3];
          lastTimePlayed = session_data[4];
          timesPlayed = session_data[5];
      }
  }
  
  textbox_location = new visual.TextBox({
    win: psychoJS.window,
    name: 'textbox_location',
    text: '',
    placeholder: 'Type here...',
    font: 'Arial',
    pos: [0, 0], 
    draggable: false,
    letterHeight: 0.2,
    lineSpacing: 1.0,
    size: [0.8, 0.5],  units: undefined, 
    ori: 0.0,
    color: 'red', colorSpace: 'rgb',
    fillColor: undefined, borderColor: 'red',
    languageStyle: 'LTR',
    bold: false, italic: false,
    opacity: undefined,
    padding: 0.0,
    alignment: 'center',
    overflow: 'visible',
    editable: false,
    multiline: true,
    anchor: 'center',
    depth: -2.0 
  });
  
  // Initialize components for Routine "initializing"
  initializingClock = new util.Clock();
  round_n = 1; //always start with round 1
  
  //Reset all participant data at session 5 --> start over from the beginning
  // ----------------------------------------------------------------------------------------------------------
  session_number = expInfo['session']; 
  
  // -----------------------------------------------------
  
  /*
  if (session_number == 5){
      alreadyPlayed = 0;
      neverPlayed = 1; 
      session_n = 1;
      score_n = 0;
      }
  */
  
  //Assigning different sizes for all assets based on the current session and used device
  
  if (mobile_device === true){
      psychoJS.window.fullscr = true;
      psychoJS.window.adjustScreenSize();
  }
  
  //declare standard sizes for all assets
  scoreboardAdjustingSizeX = 1;
  scoreboardAdjustingSizeY = 1;
  scoreboardAdjustingX = 0;
  scoreboardAdjustingY = 0;
  notepadAdjustingX = 0;
  
  //choose which level to play based on the current session_n, and adjust all asset sizes
  //each level consists of 2 distinct scenes
  
  if (session_n <= 6){  //2
      level_n = 1;
      notepad_xy_ratio = 400/438;    //400/438
      scoreboardAdjustingSizeY = 0.8;
      scoreboardAdjustingSizeX = 0.9;
      scoreboardAdjustingX = 0.008;
      scoreboardAdjustingY = 0;
  }
  if (session_n > 6 && session_n <= 12){ // 2   4
      level_n = 2;
      notepad_xy_ratio = 400/533;
      notepadAdjustingX = -0.01;
      scoreboardAdjustingSizeY = 0.8;
      scoreboardAdjustingSizeX = 0.9;
      scoreboardAdjustingX = 0.008;
  }
  if (session_n > 12 && session_n <= 18){ // 4   6
      level_n = 3;
      notepad_xy_ratio = 400/595;
      notepadAdjustingX = -0.01;
      scoreboardAdjustingSizeY = 0.85;
      scoreboardAdjustingSizeX = 0.95;
      scoreboardAdjustingX = 0.007;
  }
  if (session_n > 18 && session_n <= 24){ // 6   8
      level_n = 4;
      notepad_xy_ratio = 400/580;
      notepadAdjustingX = -0.007;
      scoreboardAdjustingSizeX = 0.9;
      scoreboardAdjustingX = 0.008;
  }
  if (session_n > 24 && session_n <= 30){ // 8
      level_n = 5;
      notepad_xy_ratio = 400/581;
      notepadAdjustingX = -0.01;
      scoreboardAdjustingSizeY = 0.8;
      scoreboardAdjustingSizeX = 0.9;
      scoreboardAdjustingX = 0.008;
  }
  if (session_n > 30 && session_n <= 36){ // 2   4
      level_n = 6;
      notepad_xy_ratio = 400/533;
      notepadAdjustingX = -0.01;
      scoreboardAdjustingSizeY = 0.8;
      scoreboardAdjustingSizeX = 0.9;
      scoreboardAdjustingX = 0.008;
  }
  if (session_n > 36 && session_n <= 42){ // 4   6
      level_n = 7;
      notepad_xy_ratio = 400/595;
      notepadAdjustingX = -0.01;
      scoreboardAdjustingSizeY = 0.85;
      scoreboardAdjustingSizeX = 0.95;
      scoreboardAdjustingX = 0.007;
  }
  if (session_n > 42 && session_n <= 48){ // 6   8
      level_n = 8;
      notepad_xy_ratio = 400/580;
      notepadAdjustingX = -0.007;
      scoreboardAdjustingSizeX = 0.9;
      scoreboardAdjustingX = 0.008;
  }
  if (session_n > 48 && session_n <= 54){ // 8
      level_n = 9;
      notepad_xy_ratio = 400/581;
      notepadAdjustingX = -0.01;
      scoreboardAdjustingSizeY = 0.8;
      scoreboardAdjustingSizeX = 0.9;
      scoreboardAdjustingX = 0.008;
  }
  if (session_n > 54){ // 8
  
      level_n = 10;
      notepad_xy_ratio = 400/581;
      notepadAdjustingX = -0.01;
      scoreboardAdjustingSizeY = 0.8;
      scoreboardAdjustingSizeX = 0.9;
      scoreboardAdjustingX = 0.008;
  }
  //Calculation of probabilities for the session
  // ----------------------------------------------------------------------------------------------------------
  
  nTrials = 150; //number of trials for each session
  
  //declare all-zero arrays for probabilities, antiprobabilities, and probability differences
  allProbabilities = new Array(nTrials).fill(0);
  antiProbabilities = new Array(nTrials).fill(0);
  differences = new Array(nTrials).fill(0);
  
  goodRun = false; //boolean to decide whether or not probabilities were created successfully
  totalCount = 0; //tracker to not get stuck in while loop
  var i;
  var d;
  
  while (((goodRun === false) && (totalCount < 100))) { //try until probabilities are satisfactory
      totalDifferences = 0; //reset total differences to zero for each new calculation
      for (i = 0; i < nTrials; i++) { //for all trials
          
          if(i === 0){ //initial probabilities
              allProbabilities[i] = weighted_random([0.2, 0.8], [0.5, 0.5]); //set randomly to 0.2 or 0.8
                      
          }else{
              step = getNormallyDistributedRandomNumber(0, 1) * 0.1; //generate a step from a normally distributed random number, multiplied by 0.1 to decrease step size
              
              count = 0; //tracker to avoid getting stuck in while loop
              
              //recalculate step size if probabilities would get out of bounds
              while (allProbabilities[i-1] + step - 0.03 * (allProbabilities[i-1] - 0.5) < 0 || allProbabilities[i-1] + step - 0.03 * (allProbabilities[i-1] - 0.5) > 1 && count < 100){
                  step = getNormallyDistributedRandomNumber(0, 1) * 0.1;
                  count = count + 1;            
              }
          
          //calculate and round probabilities
          allProbabilities[i] = Math.round((allProbabilities[i-1] + step - 0.03 * (allProbabilities[i-1] - 0.5))*100)/100;
          }
          //calculate and round anti probabilities (1 - probabilities)
          antiProbabilities[i] = Math.round((1 - allProbabilities[i])*100)/100;
          //calculate absolute differences between probabilities and anti probabilities
          differences[i] = Math.round((Math.abs(allProbabilities[i] - antiProbabilities[i]))*100)/100;
      }
      
      for(d = 0; d < nTrials; d++){ //for all trials
          totalDifferences = totalDifferences + differences[d]; //calculate the sum of all differences
      }
  
      meanDifferences = totalDifferences/nTrials //calculate mean of all differences
      
      if (meanDifferences >= 0.44 && meanDifferences <= 0.46){ //if mean of differences lies within 0.44 and 0.46
          goodRun = true; //probabilities are satisfactory --> will be accepted, otherwise: redo entire calculation
      }
  
      totalCount = totalCount + 1;
  }
  
  
  //Get the current date and time
  // ----------------------------------------------------------------------------------------------------------
  
  currentDate = new Date();
  currentDay = [parseInt(String(currentDate.getDate()).padStart(2, '0')), currentDate.getMonth()+1, currentDate.getFullYear()]; 
  currentTime = [currentDate.getHours(), currentDate.getMinutes()];
  
  //save level and score in shelf
  //psychoJS.shelf.setDictionaryFieldValue({key: ["Influenca_session_tracker", "@designer"], fieldName: expInfo['participant'], fieldValue: [session_n, score_n, languageChoice, currentDay, currentTime, timesPlayed]});
  
  experimenter_mode = expInfo['experimenter mode'];
  
  if(experimenter_mode == 1){ // enables testing without limitations for plays per day & hour
      timeToWait = 0.1;   // decreased timeout between 2 games
      timesPlayed = 0;    // reset play counter
      }
  else if (experimenter_mode == 3){ // enables testing as new player, without limitations & timeouts
      neverPlayed = 1;
      alreadyPlayed = 0;
      timeToWait = 0.1;   // decreased timeout between 2 games
      timesPlayed = 0;    // reset play counter
      session_n = 1;      // reset the session counter
      }
  else {
      timeToWait = 0;  // hours waiting
  }
  
  // ------------------------------------------------------------
  // Play restrictions
  // First 5 runs: no restriction
  // After run 5: max 1 play per day with waiting time
  // ------------------------------------------------------------
  
  // 1. First 5 sessions (session_n 1 to 6): Play anytime.
  // Note: session_n 6 is actually the 6th session, so <= 5 is 5 games.
  if(session_n <= 6){
      if(session_n == 6 && lastDayPlayed[0] == currentDay[0] && lastDayPlayed[1] == currentDay[1] && lastDayPlayed[2] == currentDay[2]){
            // First 5 runs: always allowed
          canPlay = 0;
          cantPlay = 1;
          cantPlayReason = "firstDayLimit";
       }else{
          canPlay = 1;
          cantPlay = 0;
      }
  }
  // 2. After session 5: Strictly 1 level per calendar day.
  else {
      // Check if the current date matches the last day played
      if (lastDayPlayed[0] == currentDay[0] && 
          lastDayPlayed[1] == currentDay[1] && 
          lastDayPlayed[2] == currentDay[2]) {
          
          // If it's the same day, they CANNOT play
          canPlay = 0;
          cantPlay = 1;
          cantPlayReason = "day";
      } 
      else {
          // It's a new day, they can play
          canPlay = 1;
          cantPlay = 0;
          // Reset timesPlayed for the new day
          timesPlayed = 0; 
      }
  }
  // Enforces timeToWait within first 5 runs (Claude Opus 4.8)
  if (session_n <= 6 && canPlay == 1 && Array.isArray(lastDayPlayed) && Array.isArray(lastTimePlayed) && lastTimePlayed[0] !== undefined) {
      var lastTs = new Date(lastDayPlayed[2], lastDayPlayed[1]-1, lastDayPlayed[0], lastTimePlayed[0], lastTimePlayed[1]).getTime();
      var hoursSince = (currentDate.getTime() - lastTs) / (1000 * 60 * 60);
      if (hoursSince < timeToWait) {
          canPlay = 0;
          cantPlay = 1;
          cantPlayReason = "time";
      }
  }
  
  /*
  if(session_n <= 6){
      
      if(session_n == 6 && lastDayPlayed[0] == currentDay[0] && lastDayPlayed[1] == currentDay[1] && lastDayPlayed[2] == currentDay[2]){
            // First 5 runs: always allowed
          canPlay = 0;
          cantPlay = 1;
          cantPlayReason = "firstDayLimit";
       }else{
          canPlay = 1;
          cantPlay = 0;
      }
  }
  
  else{
      if (timesPlayed >= 1 && lastDayPlayed[0] == currentDay[0] && lastDayPlayed[1] == currentDay[1] && lastDayPlayed[2] == currentDay[2]){ //if they have already played two times today
      canPlay = 0; //they cannot play again
      cantPlay = 1;
      cantPlayReason = "day";
      }
  
      else if(timesPlayed >= 1 && lastDayPlayed[0] != currentDay[0]){ //if they played more than one but on another day, they can play again today
          timesPlayed = 0; //reset number of times played 
          canPlay = 1;
          cantPlay = 0;
          }
  
      if (canPlay != 0){ //if they haven't played three times yet, check if they've played at all today
          if (lastDayPlayed[0] == currentDay[0] && lastDayPlayed[1] == currentDay[1] && lastDayPlayed[2] == currentDay[2]){
              timesPlayed = timesPlayed + 1; //increase times played today
              
              //check time difference between current time and last time played
              var timeDifference = (currentTime[0] + currentTime[1]/60) - (lastTimePlayed[0] + lastTimePlayed[1]/60);
              
              if (timeDifference < timeToWait){ //has it been long enough?
                  canPlay = 0;
                  cantPlay = 1;
                  cantPlayReason = "time";
                  }
              }
      }
  }    
  */
  // This list contains the specific session labels unlock
  const unrestrictedLabels = ["1.1", "1.2", "2.1", "2.2", "3.1", "3.2", "4.1", "4.2", "5.1", "5.2", "6.1", "6.2", "7.1", "7.2"];
  
  if (unrestrictedLabels.includes(String(expInfo['session']))) {
      canPlay = 1;
      cantPlay = 0;
      cantPlayReason = "none";
      // Optional: Reset timesPlayed so the time-check doesn't trigger
      timesPlayed = 0; 
  }
  
  if (session_n >= 4){ // if they already reached the last level
      canPlay = 0;
      cantPlay = 1;
      cantPlayReason = "endOfGame";
      }
  // Initialize components for Routine "chooseLanguage"
  chooseLanguageClock = new util.Clock();
  emptyBackground = new visual.ImageStim({
    win : psychoJS.window,
    name : 'emptyBackground', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0, 0], 
    draggable: false,
    size : [2, 1],
    color : new util.Color([0.0, 0.0, 0.0]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : 0.0 
  });
  germanFlag = new visual.ImageStim({
    win : psychoJS.window,
    name : 'germanFlag', units : undefined, 
    image : 'resources/Language_Images/germany_flag.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [(- 0.4), (- 0.15)], 
    draggable: false,
    size : [0.3, 0.3],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -1.0 
  });
  englishFlag = new visual.ImageStim({
    win : psychoJS.window,
    name : 'englishFlag', units : undefined, 
    image : 'resources/Language_Images/uk_flag.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0.4, (- 0.15)], 
    draggable: false,
    size : [0.3, 0.3],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -2.0 
  });
  languageText = new visual.TextStim({
    win: psychoJS.window,
    name: 'languageText',
    text: 'Wähle eine Sprache aus - \nChoose a language',
    font: 'Open Sans',
    units: undefined, 
    pos: [0, 0.15], draggable: false, height: 0.07,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('black'),  opacity: undefined,
    depth: -3.0 
  });
  
  languageChoiceClick = new core.Mouse({
    win: psychoJS.window,
  });
  languageChoiceClick.mouseClock = new util.Clock();
  // Initialize components for Routine "languageClickedButton"
  languageClickedButtonClock = new util.Clock();
  emptyBackground_2 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'emptyBackground_2', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0, 0], 
    draggable: false,
    size : [2, 1],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -1.0 
  });
  circleFlag = new visual.Polygon({
    win: psychoJS.window, name: 'circleFlag', 
    edges: 100, size:[1.0, 1.0],
    ori: 0.0, 
    pos: [0, 0], 
    draggable: false, 
    anchor: 'center', 
    lineWidth: undefined, 
    lineColor: new util.Color('limegreen'), 
    fillColor: new util.Color('limegreen'), 
    colorSpace: 'rgb', 
    opacity: undefined, 
    depth: -2, 
    interpolate: true, 
  });
  
  circleFlag_2 = new visual.Polygon({
    win: psychoJS.window, name: 'circleFlag_2', 
    edges: 100, size:[1.0, 1.0],
    ori: 0.0, 
    pos: [0, 0], 
    draggable: false, 
    anchor: 'center', 
    lineWidth: undefined, 
    lineColor: new util.Color('limegreen'), 
    fillColor: new util.Color('limegreen'), 
    colorSpace: 'rgb', 
    opacity: undefined, 
    depth: -3, 
    interpolate: true, 
  });
  
  germanFlag_2 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'germanFlag_2', units : undefined, 
    image : 'resources/Language_Images/germany_flag.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [(- 0.4), (- 0.15)], 
    draggable: false,
    size : [0.3, 0.3],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -4.0 
  });
  englishFlag_2 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'englishFlag_2', units : undefined, 
    image : 'resources/Language_Images/uk_flag.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0.4, (- 0.15)], 
    draggable: false,
    size : [0.3, 0.3],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -5.0 
  });
  languageText_2 = new visual.TextStim({
    win: psychoJS.window,
    name: 'languageText_2',
    text: 'Wähle eine Sprache aus - \nChoose a language',
    font: 'Open Sans',
    units: undefined, 
    pos: [0, 0.15], draggable: false, height: 0.07,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('black'),  opacity: undefined,
    depth: -6.0 
  });
  
  // Initialize components for Routine "textAssignment"
  textAssignmentClock = new util.Clock();
  // Initialize components for Routine "timingIssue"
  timingIssueClock = new util.Clock();
  // this code is for debugging ang testing only
  if(experimenter_mode == 2){
      cantPlay = 1;
      cantPlayReasonText = "Das ist ein Testtext. Es dürfen maximal zwei Spiele am Tag gespielt werden. Morgen dürfen Sie wieder spielen.";
      }
  // set the duration for displaying the info about timeout blocking
  timingIssueDisplayDuration = 5;
  emptyBackground_5 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'emptyBackground_5', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0, 0], 
    draggable: false,
    size : [2, 1],
    color : new util.Color([0.0, 0.0, 0.0]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -2.0 
  });
  informationTextbox = new visual.TextBox({
    win: psychoJS.window,
    name: 'informationTextbox',
    text: '',
    placeholder: 'Type here...',
    font: 'Arial',
    pos: [0, 0.1], 
    draggable: false,
    letterHeight: 0.065,
    lineSpacing: 1.0,
    size: [1, 1],  units: undefined, 
    ori: 0.0,
    color: 'black', colorSpace: 'rgb',
    fillColor: undefined, borderColor: undefined,
    languageStyle: 'LTR',
    bold: false, italic: false,
    opacity: undefined,
    padding: 0.0,
    alignment: 'center',
    overflow: 'visible',
    editable: false,
    multiline: true,
    anchor: 'center',
    depth: -3.0 
  });
  
  // Initialize components for Routine "global_vars"
  global_varsClock = new util.Clock();
  // Define opacities for hover buttons
  opacity1 = 0.75; // default opacity of buttons
  opacity2 = 1; // opacity if hovered over button
  
  // Window size
  // in js: 1=height; 0=width
  window_height = psychoJS.window.size[1];
  window_width = psychoJS.window.size[0];
  xrange = (window_width / window_height);
  
  // general parameters
  submitbutton_opacity = opacity1;
  submitbuttonSize = [0.3, 0.1];
  submitbuttonXY = [0, (- 0.4)];
  
  //// the next entries rule for all emaTypes
  // some positions
  sliderW = 0.9;
  sliderH = 0.1;
  sliderY = (- 0.1);
  anchorY = (sliderY - 0.1);
  
  // these values must be computed for each emaType separately
  checkBox1x = 0;
  checkBox2x = 0;
  checkBox3x = 0;
  checkBox4x = 0;
  checkBox5x = 0;
  checkBox6x = 0;
  checkBox7x = 0;
  checkBox8x = 0;
  
  // labels must be set for each emaType separately
  emaLabel1 = "tba";
  emaLabel2 = "tba";
  emaLabel3 = "tba";
  emaLabel4 = "tba";
  emaLabel5 = "tba";
  emaLabel6 = "tba";
  emaLabel7 = "tba";
  emaLabel8 = "tba";
  
  // Initialize components for Routine "device_selection"
  device_selectionClock = new util.Clock();
  mobile_device = false;
  device = "none";
  
  textbox_deviceselection = new visual.TextBox({
    win: psychoJS.window,
    name: 'textbox_deviceselection',
    text: '',
    placeholder: 'Type here...',
    font: 'Arial',
    pos: [0, 0.2], 
    draggable: false,
    letterHeight: 0.07,
    lineSpacing: 1.0,
    size: [0.95, 0.4],  units: undefined, 
    ori: 0.0,
    color: 'black', colorSpace: 'rgb',
    fillColor: undefined, borderColor: undefined,
    languageStyle: 'LTR',
    bold: false, italic: false,
    opacity: undefined,
    padding: 0.0,
    alignment: 'center',
    overflow: 'visible',
    editable: false,
    multiline: true,
    anchor: 'center',
    depth: -1.0 
  });
  
  button_PC = new visual.Polygon({
    win: psychoJS.window, name: 'button_PC', 
    edges: 100, size:[0.25, 0.25],
    ori: 0.0, 
    pos: [(- 0.3), (- 0.2)], 
    draggable: false, 
    anchor: 'center', 
    lineWidth: 1.0, 
    lineColor: new util.Color([1.0, 0.7882, 0.5373]), 
    fillColor: new util.Color([1.0, 0.8431, 0.6078]), 
    colorSpace: 'rgb', 
    opacity: 1.0, 
    depth: -2, 
    interpolate: true, 
  });
  
  button_smartphone = new visual.Polygon({
    win: psychoJS.window, name: 'button_smartphone', 
    edges: 100, size:[0.25, 0.25],
    ori: 0.0, 
    pos: [0, (- 0.2)], 
    draggable: false, 
    anchor: 'center', 
    lineWidth: 1.0, 
    lineColor: new util.Color([1.0, 0.7882, 0.5373]), 
    fillColor: new util.Color([1.0, 0.8431, 0.6078]), 
    colorSpace: 'rgb', 
    opacity: 1.0, 
    depth: -3, 
    interpolate: true, 
  });
  
  button_tablet = new visual.Polygon({
    win: psychoJS.window, name: 'button_tablet', 
    edges: 100, size:[0.25, 0.25],
    ori: 0.0, 
    pos: [0.3, (- 0.2)], 
    draggable: false, 
    anchor: 'center', 
    lineWidth: 1.0, 
    lineColor: new util.Color([1.0, 0.7882, 0.5373]), 
    fillColor: new util.Color([1.0, 0.8431, 0.6078]), 
    colorSpace: 'rgb', 
    opacity: 1.0, 
    depth: -4, 
    interpolate: true, 
  });
  
  image_PC = new visual.ImageStim({
    win : psychoJS.window,
    name : 'image_PC', units : undefined, 
    image : 'buttons/laptop.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [(- 0.3), (- 0.2)], 
    draggable: false,
    size : [0.2, 0.2],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -5.0 
  });
  image_smartphone = new visual.ImageStim({
    win : psychoJS.window,
    name : 'image_smartphone', units : undefined, 
    image : 'buttons/smartphone.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0, (- 0.2)], 
    draggable: false,
    size : [0.2, 0.2],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -6.0 
  });
  image_tablet = new visual.ImageStim({
    win : psychoJS.window,
    name : 'image_tablet', units : undefined, 
    image : 'buttons/tablet.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0.3, (- 0.2)], 
    draggable: false,
    size : [0.2, 0.2],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -7.0 
  });
  textbox_PC = new visual.TextBox({
    win: psychoJS.window,
    name: 'textbox_PC',
    text: '',
    placeholder: 'Type here...',
    font: 'Arial',
    pos: [(- 0.3), (- 0.35)], 
    draggable: false,
    letterHeight: 0.04,
    lineSpacing: 1.0,
    size: [0.3, 0.1],  units: undefined, 
    ori: 0.0,
    color: 'black', colorSpace: 'rgb',
    fillColor: undefined, borderColor: undefined,
    languageStyle: 'LTR',
    bold: false, italic: false,
    opacity: undefined,
    padding: 0.0,
    alignment: 'center',
    overflow: 'visible',
    editable: false,
    multiline: true,
    anchor: 'center',
    depth: -8.0 
  });
  
  textbox_smartphone = new visual.TextBox({
    win: psychoJS.window,
    name: 'textbox_smartphone',
    text: '',
    placeholder: 'Type here...',
    font: 'Arial',
    pos: [0, (- 0.35)], 
    draggable: false,
    letterHeight: 0.04,
    lineSpacing: 1.0,
    size: [0.3, 0.1],  units: undefined, 
    ori: 0.0,
    color: 'black', colorSpace: 'rgb',
    fillColor: undefined, borderColor: undefined,
    languageStyle: 'LTR',
    bold: false, italic: false,
    opacity: undefined,
    padding: 0.0,
    alignment: 'center',
    overflow: 'visible',
    editable: false,
    multiline: true,
    anchor: 'center',
    depth: -9.0 
  });
  
  textbox_tablet = new visual.TextBox({
    win: psychoJS.window,
    name: 'textbox_tablet',
    text: '',
    placeholder: 'Type here...',
    font: 'Arial',
    pos: [0.3, (- 0.35)], 
    draggable: false,
    letterHeight: 0.04,
    lineSpacing: 1.0,
    size: [0.3, 0.1],  units: undefined, 
    ori: 0.0,
    color: 'black', colorSpace: 'rgb',
    fillColor: undefined, borderColor: undefined,
    languageStyle: 'LTR',
    bold: false, italic: false,
    opacity: undefined,
    padding: 0.0,
    alignment: 'center',
    overflow: 'visible',
    editable: false,
    multiline: true,
    anchor: 'center',
    depth: -10.0 
  });
  
  mouse_deviceselection = new core.Mouse({
    win: psychoJS.window,
  });
  mouse_deviceselection.mouseClock = new util.Clock();
  textbox_sourceicons = new visual.TextBox({
    win: psychoJS.window,
    name: 'textbox_sourceicons',
    text: 'Icons from https://icons8.com/',
    placeholder: 'Type here...',
    font: 'Arial',
    pos: [0, 0], 
    draggable: false,
    letterHeight: 0.015,
    lineSpacing: 1.0,
    size: [0.3, 0.04],  units: undefined, 
    ori: 0.0,
    color: [0.6549, 0.6549, 0.6549], colorSpace: 'rgb',
    fillColor: undefined, borderColor: undefined,
    languageStyle: 'LTR',
    bold: false, italic: false,
    opacity: undefined,
    padding: 0.0,
    alignment: 'center',
    overflow: 'visible',
    editable: false,
    multiline: true,
    anchor: 'center',
    depth: -12.0 
  });
  
  // Initialize components for Routine "mobileLandscape"
  mobileLandscapeClock = new util.Clock();
  requestLandscapeText = "tba";
  
  textbox_requestLandscape = new visual.TextBox({
    win: psychoJS.window,
    name: 'textbox_requestLandscape',
    text: '',
    placeholder: 'Type here...',
    font: 'Open Sans',
    pos: [0, 0.15], 
    draggable: false,
    letterHeight: 0.035,
    lineSpacing: 1.0,
    size: [0.9, 0.3],  units: undefined, 
    ori: 0.0,
    color: 'black', colorSpace: 'rgb',
    fillColor: undefined, borderColor: undefined,
    languageStyle: 'LTR',
    bold: false, italic: false,
    opacity: undefined,
    padding: 0.0,
    alignment: 'center',
    overflow: 'visible',
    editable: false,
    multiline: true,
    anchor: 'center',
    depth: -1.0 
  });
  
  image_tiltphone = new visual.ImageStim({
    win : psychoJS.window,
    name : 'image_tiltphone', units : undefined, 
    image : 'buttons/tilt_phone.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0.0, (- 0.1)], 
    draggable: false,
    size : [0.15, 0.15],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -2.0 
  });
  textbox_sourcetilt = new visual.TextBox({
    win: psychoJS.window,
    name: 'textbox_sourcetilt',
    text: 'Icon from https://icons8.com',
    placeholder: 'Type here...',
    font: 'Open Sans',
    pos: [0.35, (- 0.4)], 
    draggable: false,
    letterHeight: 0.015,
    lineSpacing: 1.0,
    size: [0.2, 0.1],  units: undefined, 
    ori: 0.0,
    color: 'black', colorSpace: 'rgb',
    fillColor: undefined, borderColor: undefined,
    languageStyle: 'LTR',
    bold: false, italic: false,
    opacity: undefined,
    padding: 0.0,
    alignment: 'center',
    overflow: 'visible',
    editable: false,
    multiline: true,
    anchor: 'center',
    depth: -3.0 
  });
  
  polygon_landscape = new visual.Rect ({
    win: psychoJS.window, name: 'polygon_landscape', 
    width: submitbuttonSize[0], height: submitbuttonSize[1],
    ori: 0.0, 
    pos: [0, (- 0.3)], 
    draggable: false, 
    anchor: 'center', 
    lineWidth: 1.0, 
    lineColor: new util.Color('black'), 
    fillColor: new util.Color('white'), 
    colorSpace: 'rgb', 
    opacity: undefined, 
    depth: -4, 
    interpolate: true, 
  });
  
  textbox_submitLandscape = new visual.TextBox({
    win: psychoJS.window,
    name: 'textbox_submitLandscape',
    text: '',
    placeholder: 'Type here...',
    font: 'Arial',
    pos: [0, (- 0.3)], 
    draggable: false,
    letterHeight: 0.05,
    lineSpacing: 1.0,
    size: submitbuttonSize,  units: undefined, 
    ori: 0.0,
    color: 'black', colorSpace: 'rgb',
    fillColor: undefined, borderColor: undefined,
    languageStyle: 'LTR',
    bold: false, italic: false,
    opacity: undefined,
    padding: 0.0,
    alignment: 'center',
    overflow: 'visible',
    editable: false,
    multiline: true,
    anchor: 'center',
    depth: -5.0 
  });
  
  mouse_landscape = new core.Mouse({
    win: psychoJS.window,
  });
  mouse_landscape.mouseClock = new util.Clock();
  // Initialize components for Routine "load_instructions"
  load_instructionsClock = new util.Clock();
  // Initialize components for Routine "emaInstructions"
  emaInstructionsClock = new util.Clock();
  textbox_instructions = new visual.TextBox({
    win: psychoJS.window,
    name: 'textbox_instructions',
    text: '',
    placeholder: 'Type here...',
    font: 'Arial',
    pos: [0, 0.1], 
    draggable: false,
    letterHeight: 0.035,
    lineSpacing: 1.0,
    size: [0.9, 0.6],  units: undefined, 
    ori: 0.0,
    color: [(- 1.0), (- 1.0), (- 1.0)], colorSpace: 'rgb',
    fillColor: undefined, borderColor: undefined,
    languageStyle: 'LTR',
    bold: false, italic: false,
    opacity: undefined,
    padding: 0.0,
    alignment: 'center-left',
    overflow: 'visible',
    editable: false,
    multiline: true,
    anchor: 'center',
    depth: -2.0 
  });
  
  mouse_instructions = new core.Mouse({
    win: psychoJS.window,
  });
  mouse_instructions.mouseClock = new util.Clock();
  polygon_submitbutton = new visual.Rect ({
    win: psychoJS.window, name: 'polygon_submitbutton', 
    width: submitbuttonSize[0], height: submitbuttonSize[1],
    ori: 0.0, 
    pos: submitbuttonXY, 
    draggable: false, 
    anchor: 'center', 
    lineWidth: 2.0, 
    lineColor: new util.Color([(- 1), (- 1), (- 1)]), 
    fillColor: new util.Color([0.9, 0.9, 0.9]), 
    colorSpace: 'rgb', 
    opacity: 1.0, 
    depth: -4, 
    interpolate: true, 
  });
  
  textbox_submitbutton = new visual.TextBox({
    win: psychoJS.window,
    name: 'textbox_submitbutton',
    text: '',
    placeholder: 'Type here...',
    font: 'Arial',
    pos: submitbuttonXY, 
    draggable: false,
    letterHeight: 0.04,
    lineSpacing: 1.0,
    size: submitbuttonSize,  units: undefined, 
    ori: 0.0,
    color: 'black', colorSpace: 'rgb',
    fillColor: undefined, borderColor: undefined,
    languageStyle: 'LTR',
    bold: false, italic: false,
    opacity: 1.0,
    padding: 0.0,
    alignment: 'center',
    overflow: 'visible',
    editable: false,
    multiline: true,
    anchor: 'center',
    depth: -5.0 
  });
  
  // Initialize components for Routine "emaController"
  emaControllerClock = new util.Clock();
  // declare some variables
  emaType = 0;
  emaSkipNext = false;
  emaQuestion = "no question";
  emaResponse = "no response";
  
  
  // Initialize components for Routine "emaType1"
  emaType1Clock = new util.Clock();
  // track if ratings have been given to all sliders
  ratingGiven = false;
  
  textbox_emaType1 = new visual.TextBox({
    win: psychoJS.window,
    name: 'textbox_emaType1',
    text: '',
    placeholder: 'Type here...',
    font: 'Open Sans',
    pos: [0, 0.2], 
    draggable: false,
    letterHeight: 0.05,
    lineSpacing: 1.0,
    size: [0.9, 0.4],  units: undefined, 
    ori: 0.0,
    color: 'black', colorSpace: 'rgb',
    fillColor: undefined, borderColor: undefined,
    languageStyle: 'LTR',
    bold: false, italic: false,
    opacity: undefined,
    padding: 0.0,
    alignment: 'center',
    overflow: 'visible',
    editable: false,
    multiline: true,
    anchor: 'center',
    depth: -2.0 
  });
  
  slider_emaType1 = new visual.Slider({
    win: psychoJS.window, name: 'slider_emaType1',
    startValue: 50,
    size: [sliderW, 0.1], pos: [0, sliderY], ori: 0.0, units: psychoJS.window.units,
    labels: undefined, fontSize: 0.05, ticks: [0, 100],
    granularity: 0.0, style: ["SLIDER"],
    color: new util.Color('lightgrey'), markerColor: new util.Color('red'), lineColor: new util.Color('lightgrey'), 
    opacity: undefined, fontFamily: 'Open Sans', bold: true, italic: false, depth: -3, 
    flip: false,
  });
  
  textbox_emaType1LeftAnchor = new visual.TextBox({
    win: psychoJS.window,
    name: 'textbox_emaType1LeftAnchor',
    text: '',
    placeholder: 'Type here...',
    font: 'Open Sans',
    pos: [((- sliderW) / 2), anchorY], 
    draggable: false,
    letterHeight: 0.035,
    lineSpacing: 1.0,
    size: [0.25, 0.1],  units: undefined, 
    ori: 0.0,
    color: 'black', colorSpace: 'rgb',
    fillColor: undefined, borderColor: undefined,
    languageStyle: 'LTR',
    bold: false, italic: false,
    opacity: undefined,
    padding: 0.0,
    alignment: 'center',
    overflow: 'visible',
    editable: false,
    multiline: true,
    anchor: 'center',
    depth: -4.0 
  });
  
  textbox_emaType1RightAnchor = new visual.TextBox({
    win: psychoJS.window,
    name: 'textbox_emaType1RightAnchor',
    text: '',
    placeholder: 'Type here...',
    font: 'Open Sans',
    pos: [(sliderW / 2), anchorY], 
    draggable: false,
    letterHeight: 0.035,
    lineSpacing: 1.0,
    size: [0.25, 0.1],  units: undefined, 
    ori: 0.0,
    color: 'black', colorSpace: 'rgb',
    fillColor: undefined, borderColor: undefined,
    languageStyle: 'LTR',
    bold: false, italic: false,
    opacity: undefined,
    padding: 0.0,
    alignment: 'center',
    overflow: 'visible',
    editable: false,
    multiline: true,
    anchor: 'center',
    depth: -5.0 
  });
  
  polygon_submitbuttonType1 = new visual.Rect ({
    win: psychoJS.window, name: 'polygon_submitbuttonType1', 
    width: submitbuttonSize[0], height: submitbuttonSize[1],
    ori: 0.0, 
    pos: submitbuttonXY, 
    draggable: false, 
    anchor: 'center', 
    lineWidth: 2.0, 
    lineColor: new util.Color([(- 1), (- 1), (- 1)]), 
    fillColor: new util.Color([0.9, 0.9, 0.9]), 
    colorSpace: 'rgb', 
    opacity: 1.0, 
    depth: -6, 
    interpolate: true, 
  });
  
  textbox_submitbuttonType1 = new visual.TextBox({
    win: psychoJS.window,
    name: 'textbox_submitbuttonType1',
    text: '',
    placeholder: 'Type here...',
    font: 'Open Sans',
    pos: submitbuttonXY, 
    draggable: false,
    letterHeight: 0.04,
    lineSpacing: 1.0,
    size: submitbuttonSize,  units: undefined, 
    ori: 0.0,
    color: 'black', colorSpace: 'rgb',
    fillColor: undefined, borderColor: undefined,
    languageStyle: 'LTR',
    bold: false, italic: false,
    opacity: 1.0,
    padding: 0.0,
    alignment: 'center',
    overflow: 'visible',
    editable: false,
    multiline: true,
    anchor: 'center',
    depth: -7.0 
  });
  
  mouse_type1 = new core.Mouse({
    win: psychoJS.window,
  });
  mouse_type1.mouseClock = new util.Clock();
  // Initialize components for Routine "emaType2"
  emaType2Clock = new util.Clock();
  // track if ratings have been given to all sliders
  ratingGiven = false;
  
  textbox_emaType2 = new visual.TextBox({
    win: psychoJS.window,
    name: 'textbox_emaType2',
    text: '',
    placeholder: 'Type here...',
    font: 'Open Sans',
    pos: [0, 0.2], 
    draggable: false,
    letterHeight: 0.05,
    lineSpacing: 1.0,
    size: [0.9, 0.4],  units: undefined, 
    ori: 0.0,
    color: 'black', colorSpace: 'rgb',
    fillColor: undefined, borderColor: undefined,
    languageStyle: 'LTR',
    bold: false, italic: false,
    opacity: undefined,
    padding: 0.0,
    alignment: 'center',
    overflow: 'visible',
    editable: false,
    multiline: true,
    anchor: 'center',
    depth: -2.0 
  });
  
  slider_emaType2 = new visual.Slider({
    win: psychoJS.window, name: 'slider_emaType2',
    startValue: undefined,
    size: [sliderW, sliderH], pos: [0, sliderY], ori: 0.0, units: psychoJS.window.units,
    labels: [1, 2, 3, 4, 5, 6], fontSize: 0.05, ticks: [],
    granularity: 1, style: ["RADIO"],
    color: new util.Color('white'), markerColor: new util.Color('red'), lineColor: new util.Color('white'), 
    opacity: undefined, fontFamily: 'Open Sans', bold: true, italic: false, depth: -3, 
    flip: false,
  });
  
  polygon_submitbuttonType2 = new visual.Rect ({
    win: psychoJS.window, name: 'polygon_submitbuttonType2', 
    width: submitbuttonSize[0], height: submitbuttonSize[1],
    ori: 0.0, 
    pos: submitbuttonXY, 
    draggable: false, 
    anchor: 'center', 
    lineWidth: 2.0, 
    lineColor: new util.Color([(- 1), (- 1), (- 1)]), 
    fillColor: new util.Color([0.9, 0.9, 0.9]), 
    colorSpace: 'rgb', 
    opacity: 1.0, 
    depth: -4, 
    interpolate: true, 
  });
  
  textbox_submitbuttonType2 = new visual.TextBox({
    win: psychoJS.window,
    name: 'textbox_submitbuttonType2',
    text: '',
    placeholder: 'Type here...',
    font: 'Open Sans',
    pos: submitbuttonXY, 
    draggable: false,
    letterHeight: 0.04,
    lineSpacing: 1.0,
    size: submitbuttonSize,  units: undefined, 
    ori: 0.0,
    color: 'black', colorSpace: 'rgb',
    fillColor: undefined, borderColor: undefined,
    languageStyle: 'LTR',
    bold: false, italic: false,
    opacity: 1.0,
    padding: 0.0,
    alignment: 'center',
    overflow: 'visible',
    editable: false,
    multiline: true,
    anchor: 'center',
    depth: -5.0 
  });
  
  mouse_type2 = new core.Mouse({
    win: psychoJS.window,
  });
  mouse_type2.mouseClock = new util.Clock();
  textbox_emaType2Box1 = new visual.TextBox({
    win: psychoJS.window,
    name: 'textbox_emaType2Box1',
    text: '',
    placeholder: 'Type here...',
    font: 'Open Sans',
    pos: [0, 0], 
    draggable: false,
    letterHeight: 0.05,
    lineSpacing: 1.0,
    size: [sliderH, sliderH],  units: undefined, 
    ori: 0.0,
    color: undefined, colorSpace: 'rgb',
    fillColor: undefined, borderColor: 'Black',
    languageStyle: 'LTR',
    bold: false, italic: false,
    opacity: undefined,
    padding: 0.0,
    alignment: 'center',
    overflow: 'visible',
    editable: false,
    multiline: true,
    anchor: 'center',
    depth: -7.0 
  });
  
  textbox_emaType2Box2 = new visual.TextBox({
    win: psychoJS.window,
    name: 'textbox_emaType2Box2',
    text: '',
    placeholder: 'Type here...',
    font: 'Open Sans',
    pos: [0, 0], 
    draggable: false,
    letterHeight: 0.05,
    lineSpacing: 1.0,
    size: [sliderH, sliderH],  units: undefined, 
    ori: 0.0,
    color: undefined, colorSpace: 'rgb',
    fillColor: undefined, borderColor: 'Black',
    languageStyle: 'LTR',
    bold: false, italic: false,
    opacity: undefined,
    padding: 0.0,
    alignment: 'center',
    overflow: 'visible',
    editable: false,
    multiline: true,
    anchor: 'center',
    depth: -8.0 
  });
  
  textbox_emaType2Box3 = new visual.TextBox({
    win: psychoJS.window,
    name: 'textbox_emaType2Box3',
    text: '',
    placeholder: 'Type here...',
    font: 'Open Sans',
    pos: [0, 0], 
    draggable: false,
    letterHeight: 0.05,
    lineSpacing: 1.0,
    size: [sliderH, sliderH],  units: undefined, 
    ori: 0.0,
    color: undefined, colorSpace: 'rgb',
    fillColor: undefined, borderColor: 'Black',
    languageStyle: 'LTR',
    bold: false, italic: false,
    opacity: undefined,
    padding: 0.0,
    alignment: 'center',
    overflow: 'visible',
    editable: false,
    multiline: true,
    anchor: 'center',
    depth: -9.0 
  });
  
  textbox_emaType2Box4 = new visual.TextBox({
    win: psychoJS.window,
    name: 'textbox_emaType2Box4',
    text: '',
    placeholder: 'Type here...',
    font: 'Open Sans',
    pos: [0, 0], 
    draggable: false,
    letterHeight: 0.05,
    lineSpacing: 1.0,
    size: [sliderH, sliderH],  units: undefined, 
    ori: 0.0,
    color: undefined, colorSpace: 'rgb',
    fillColor: undefined, borderColor: 'Black',
    languageStyle: 'LTR',
    bold: false, italic: false,
    opacity: undefined,
    padding: 0.0,
    alignment: 'center',
    overflow: 'visible',
    editable: false,
    multiline: true,
    anchor: 'center',
    depth: -10.0 
  });
  
  textbox_emaType2Box5 = new visual.TextBox({
    win: psychoJS.window,
    name: 'textbox_emaType2Box5',
    text: '',
    placeholder: 'Type here...',
    font: 'Open Sans',
    pos: [0, 0], 
    draggable: false,
    letterHeight: 0.05,
    lineSpacing: 1.0,
    size: [sliderH, sliderH],  units: undefined, 
    ori: 0.0,
    color: undefined, colorSpace: 'rgb',
    fillColor: undefined, borderColor: 'Black',
    languageStyle: 'LTR',
    bold: false, italic: false,
    opacity: undefined,
    padding: 0.0,
    alignment: 'center',
    overflow: 'visible',
    editable: false,
    multiline: true,
    anchor: 'center',
    depth: -11.0 
  });
  
  textbox_emaType2Box6 = new visual.TextBox({
    win: psychoJS.window,
    name: 'textbox_emaType2Box6',
    text: '',
    placeholder: 'Type here...',
    font: 'Open Sans',
    pos: [0, 0], 
    draggable: false,
    letterHeight: 0.05,
    lineSpacing: 1.0,
    size: [sliderH, sliderH],  units: undefined, 
    ori: 0.0,
    color: undefined, colorSpace: 'rgb',
    fillColor: undefined, borderColor: 'Black',
    languageStyle: 'LTR',
    bold: false, italic: false,
    opacity: undefined,
    padding: 0.0,
    alignment: 'center',
    overflow: 'visible',
    editable: false,
    multiline: true,
    anchor: 'center',
    depth: -12.0 
  });
  
  textbox_emaType2Label1 = new visual.TextBox({
    win: psychoJS.window,
    name: 'textbox_emaType2Label1',
    text: '<0.5h',
    placeholder: 'Type here...',
    font: 'Open Sans',
    pos: [0, 0], 
    draggable: false,
    letterHeight: sliderH/2,
    lineSpacing: 1.0,
    size: [(sliderH * 2), sliderH],  units: undefined, 
    ori: 0.0,
    color: 'black', colorSpace: 'rgb',
    fillColor: undefined, borderColor: undefined,
    languageStyle: 'LTR',
    bold: false, italic: false,
    opacity: undefined,
    padding: 0.0,
    alignment: 'center',
    overflow: 'visible',
    editable: false,
    multiline: true,
    anchor: 'center',
    depth: -13.0 
  });
  
  textbox_emaType2Label2 = new visual.TextBox({
    win: psychoJS.window,
    name: 'textbox_emaType2Label2',
    text: '1h',
    placeholder: 'Type here...',
    font: 'Open Sans',
    pos: [0, 0], 
    draggable: false,
    letterHeight: sliderH/2,
    lineSpacing: 1.0,
    size: [(sliderH * 2), sliderH],  units: undefined, 
    ori: 0.0,
    color: 'black', colorSpace: 'rgb',
    fillColor: undefined, borderColor: undefined,
    languageStyle: 'LTR',
    bold: false, italic: false,
    opacity: undefined,
    padding: 0.0,
    alignment: 'center',
    overflow: 'visible',
    editable: false,
    multiline: true,
    anchor: 'center',
    depth: -14.0 
  });
  
  textbox_emaType2Label3 = new visual.TextBox({
    win: psychoJS.window,
    name: 'textbox_emaType2Label3',
    text: '1.5h',
    placeholder: 'Type here...',
    font: 'Open Sans',
    pos: [0, 0], 
    draggable: false,
    letterHeight: sliderH/2,
    lineSpacing: 1.0,
    size: [(sliderH * 2), sliderH],  units: undefined, 
    ori: 0.0,
    color: 'black', colorSpace: 'rgb',
    fillColor: undefined, borderColor: undefined,
    languageStyle: 'LTR',
    bold: false, italic: false,
    opacity: undefined,
    padding: 0.0,
    alignment: 'center',
    overflow: 'visible',
    editable: false,
    multiline: true,
    anchor: 'center',
    depth: -15.0 
  });
  
  textbox_emaType2Label4 = new visual.TextBox({
    win: psychoJS.window,
    name: 'textbox_emaType2Label4',
    text: '2h',
    placeholder: 'Type here...',
    font: 'Open Sans',
    pos: [0, 0], 
    draggable: false,
    letterHeight: sliderH/2,
    lineSpacing: 1.0,
    size: [(sliderH * 2), sliderH],  units: undefined, 
    ori: 0.0,
    color: 'black', colorSpace: 'rgb',
    fillColor: undefined, borderColor: undefined,
    languageStyle: 'LTR',
    bold: false, italic: false,
    opacity: undefined,
    padding: 0.0,
    alignment: 'center',
    overflow: 'visible',
    editable: false,
    multiline: true,
    anchor: 'center',
    depth: -16.0 
  });
  
  textbox_emaType2Label5 = new visual.TextBox({
    win: psychoJS.window,
    name: 'textbox_emaType2Label5',
    text: '2.5h',
    placeholder: 'Type here...',
    font: 'Open Sans',
    pos: [0, 0], 
    draggable: false,
    letterHeight: sliderH/2,
    lineSpacing: 1.0,
    size: [(sliderH * 2), sliderH],  units: undefined, 
    ori: 0.0,
    color: 'black', colorSpace: 'rgb',
    fillColor: undefined, borderColor: undefined,
    languageStyle: 'LTR',
    bold: false, italic: false,
    opacity: undefined,
    padding: 0.0,
    alignment: 'center',
    overflow: 'visible',
    editable: false,
    multiline: true,
    anchor: 'center',
    depth: -17.0 
  });
  
  textbox_emaType2Label6 = new visual.TextBox({
    win: psychoJS.window,
    name: 'textbox_emaType2Label6',
    text: '>3h',
    placeholder: 'Type here...',
    font: 'Open Sans',
    pos: [0, 0], 
    draggable: false,
    letterHeight: sliderH/2,
    lineSpacing: 1.0,
    size: [(sliderH * 2), sliderH],  units: undefined, 
    ori: 0.0,
    color: 'black', colorSpace: 'rgb',
    fillColor: undefined, borderColor: undefined,
    languageStyle: 'LTR',
    bold: false, italic: false,
    opacity: undefined,
    padding: 0.0,
    alignment: 'center',
    overflow: 'visible',
    editable: false,
    multiline: true,
    anchor: 'center',
    depth: -18.0 
  });
  
  // Initialize components for Routine "emaType3"
  emaType3Clock = new util.Clock();
  type3sliderW = 0.5;
  
  // track if ratings have been given to all sliders
  ratingGiven = false;
  
  textbox_emaType3 = new visual.TextBox({
    win: psychoJS.window,
    name: 'textbox_emaType3',
    text: '',
    placeholder: 'Type here...',
    font: 'Open Sans',
    pos: [0, 0.2], 
    draggable: false,
    letterHeight: 0.05,
    lineSpacing: 1.0,
    size: [0.9, 0.4],  units: undefined, 
    ori: 0.0,
    color: 'black', colorSpace: 'rgb',
    fillColor: undefined, borderColor: undefined,
    languageStyle: 'LTR',
    bold: false, italic: false,
    opacity: undefined,
    padding: 0.0,
    alignment: 'center',
    overflow: 'visible',
    editable: false,
    multiline: true,
    anchor: 'center',
    depth: -2.0 
  });
  
  slider_emaType3 = new visual.Slider({
    win: psychoJS.window, name: 'slider_emaType3',
    startValue: undefined,
    size: [type3sliderW, sliderH], pos: [0, sliderY], ori: 0.0, units: psychoJS.window.units,
    labels: [1, 2], fontSize: 0.05, ticks: [],
    granularity: 1, style: ["RADIO"],
    color: new util.Color('white'), markerColor: new util.Color('red'), lineColor: new util.Color('white'), 
    opacity: undefined, fontFamily: 'Open Sans', bold: true, italic: false, depth: -3, 
    flip: false,
  });
  
  polygon_submitbuttonType3 = new visual.Rect ({
    win: psychoJS.window, name: 'polygon_submitbuttonType3', 
    width: submitbuttonSize[0], height: submitbuttonSize[1],
    ori: 0.0, 
    pos: submitbuttonXY, 
    draggable: false, 
    anchor: 'center', 
    lineWidth: 2.0, 
    lineColor: new util.Color([(- 1), (- 1), (- 1)]), 
    fillColor: new util.Color([0.9, 0.9, 0.9]), 
    colorSpace: 'rgb', 
    opacity: 1.0, 
    depth: -4, 
    interpolate: true, 
  });
  
  textbox_submitbuttonType3 = new visual.TextBox({
    win: psychoJS.window,
    name: 'textbox_submitbuttonType3',
    text: '',
    placeholder: 'Type here...',
    font: 'Open Sans',
    pos: submitbuttonXY, 
    draggable: false,
    letterHeight: 0.04,
    lineSpacing: 1.0,
    size: submitbuttonSize,  units: undefined, 
    ori: 0.0,
    color: 'black', colorSpace: 'rgb',
    fillColor: undefined, borderColor: undefined,
    languageStyle: 'LTR',
    bold: false, italic: false,
    opacity: 1.0,
    padding: 0.0,
    alignment: 'center',
    overflow: 'visible',
    editable: false,
    multiline: true,
    anchor: 'center',
    depth: -5.0 
  });
  
  mouse_type3 = new core.Mouse({
    win: psychoJS.window,
  });
  mouse_type3.mouseClock = new util.Clock();
  textbox_emaType3Box1 = new visual.TextBox({
    win: psychoJS.window,
    name: 'textbox_emaType3Box1',
    text: '',
    placeholder: 'Type here...',
    font: 'Open Sans',
    pos: [0, 0], 
    draggable: false,
    letterHeight: 0.05,
    lineSpacing: 1.0,
    size: [sliderH, sliderH],  units: undefined, 
    ori: 0.0,
    color: undefined, colorSpace: 'rgb',
    fillColor: undefined, borderColor: 'Black',
    languageStyle: 'LTR',
    bold: false, italic: false,
    opacity: undefined,
    padding: 0.0,
    alignment: 'center',
    overflow: 'visible',
    editable: false,
    multiline: true,
    anchor: 'center',
    depth: -7.0 
  });
  
  textbox_emaType3Box2 = new visual.TextBox({
    win: psychoJS.window,
    name: 'textbox_emaType3Box2',
    text: '',
    placeholder: 'Type here...',
    font: 'Open Sans',
    pos: [0, 0], 
    draggable: false,
    letterHeight: 0.05,
    lineSpacing: 1.0,
    size: [sliderH, sliderH],  units: undefined, 
    ori: 0.0,
    color: undefined, colorSpace: 'rgb',
    fillColor: undefined, borderColor: 'Black',
    languageStyle: 'LTR',
    bold: false, italic: false,
    opacity: undefined,
    padding: 0.0,
    alignment: 'center',
    overflow: 'visible',
    editable: false,
    multiline: true,
    anchor: 'center',
    depth: -8.0 
  });
  
  textbox_emaType3Label1 = new visual.TextBox({
    win: psychoJS.window,
    name: 'textbox_emaType3Label1',
    text: '',
    placeholder: 'Type here...',
    font: 'Open Sans',
    pos: [0, 0], 
    draggable: false,
    letterHeight: sliderH/2,
    lineSpacing: 1.0,
    size: [(sliderH * 2), sliderH],  units: undefined, 
    ori: 0.0,
    color: 'black', colorSpace: 'rgb',
    fillColor: undefined, borderColor: undefined,
    languageStyle: 'LTR',
    bold: false, italic: false,
    opacity: undefined,
    padding: 0.0,
    alignment: 'center',
    overflow: 'visible',
    editable: false,
    multiline: true,
    anchor: 'center',
    depth: -9.0 
  });
  
  textbox_emaType3Label2 = new visual.TextBox({
    win: psychoJS.window,
    name: 'textbox_emaType3Label2',
    text: '',
    placeholder: 'Type here...',
    font: 'Open Sans',
    pos: [0, 0], 
    draggable: false,
    letterHeight: sliderH/2,
    lineSpacing: 1.0,
    size: [(sliderH * 2), sliderH],  units: undefined, 
    ori: 0.0,
    color: 'black', colorSpace: 'rgb',
    fillColor: undefined, borderColor: undefined,
    languageStyle: 'LTR',
    bold: false, italic: false,
    opacity: undefined,
    padding: 0.0,
    alignment: 'center',
    overflow: 'visible',
    editable: false,
    multiline: true,
    anchor: 'center',
    depth: -10.0 
  });
  
  // Initialize components for Routine "emaType4"
  emaType4Clock = new util.Clock();
  // track if ratings have been given to all sliders
  ratingGiven = false;
  
  textbox_emaType4 = new visual.TextBox({
    win: psychoJS.window,
    name: 'textbox_emaType4',
    text: '',
    placeholder: 'Type here...',
    font: 'Open Sans',
    pos: [0, 0.2], 
    draggable: false,
    letterHeight: 0.05,
    lineSpacing: 1.0,
    size: [0.9, 0.4],  units: undefined, 
    ori: 0.0,
    color: 'black', colorSpace: 'rgb',
    fillColor: undefined, borderColor: undefined,
    languageStyle: 'LTR',
    bold: false, italic: false,
    opacity: undefined,
    padding: 0.0,
    alignment: 'center',
    overflow: 'visible',
    editable: false,
    multiline: true,
    anchor: 'center',
    depth: -2.0 
  });
  
  slider_emaType4 = new visual.Slider({
    win: psychoJS.window, name: 'slider_emaType4',
    startValue: 50,
    size: [sliderW, 0.1], pos: [0, sliderY], ori: 0.0, units: psychoJS.window.units,
    labels: undefined, fontSize: 0.05, ticks: [0, 100],
    granularity: 0.0, style: ["SLIDER"],
    color: new util.Color('lightgrey'), markerColor: new util.Color('red'), lineColor: new util.Color('lightgrey'), 
    opacity: undefined, fontFamily: 'Open Sans', bold: true, italic: false, depth: -3, 
    flip: false,
  });
  
  textbox_emaType4LeftAnchor = new visual.TextBox({
    win: psychoJS.window,
    name: 'textbox_emaType4LeftAnchor',
    text: '',
    placeholder: 'Type here...',
    font: 'Open Sans',
    pos: [((- sliderW) / 2), anchorY], 
    draggable: false,
    letterHeight: 0.035,
    lineSpacing: 1.0,
    size: [0.25, 0.1],  units: undefined, 
    ori: 0.0,
    color: 'black', colorSpace: 'rgb',
    fillColor: undefined, borderColor: undefined,
    languageStyle: 'LTR',
    bold: false, italic: false,
    opacity: undefined,
    padding: 0.0,
    alignment: 'center',
    overflow: 'visible',
    editable: false,
    multiline: true,
    anchor: 'center',
    depth: -4.0 
  });
  
  textbox_emaType4RightAnchor = new visual.TextBox({
    win: psychoJS.window,
    name: 'textbox_emaType4RightAnchor',
    text: '',
    placeholder: 'Type here...',
    font: 'Open Sans',
    pos: [(sliderW / 2), anchorY], 
    draggable: false,
    letterHeight: 0.035,
    lineSpacing: 1.0,
    size: [0.25, 0.1],  units: undefined, 
    ori: 0.0,
    color: 'black', colorSpace: 'rgb',
    fillColor: undefined, borderColor: undefined,
    languageStyle: 'LTR',
    bold: false, italic: false,
    opacity: undefined,
    padding: 0.0,
    alignment: 'center',
    overflow: 'visible',
    editable: false,
    multiline: true,
    anchor: 'center',
    depth: -5.0 
  });
  
  polygon_submitbuttonType4 = new visual.Rect ({
    win: psychoJS.window, name: 'polygon_submitbuttonType4', 
    width: submitbuttonSize[0], height: submitbuttonSize[1],
    ori: 0.0, 
    pos: submitbuttonXY, 
    draggable: false, 
    anchor: 'center', 
    lineWidth: 2.0, 
    lineColor: new util.Color([(- 1), (- 1), (- 1)]), 
    fillColor: new util.Color([0.9, 0.9, 0.9]), 
    colorSpace: 'rgb', 
    opacity: 1.0, 
    depth: -6, 
    interpolate: true, 
  });
  
  textbox_submitbuttonType4 = new visual.TextBox({
    win: psychoJS.window,
    name: 'textbox_submitbuttonType4',
    text: '',
    placeholder: 'Type here...',
    font: 'Open Sans',
    pos: submitbuttonXY, 
    draggable: false,
    letterHeight: 0.04,
    lineSpacing: 1.0,
    size: submitbuttonSize,  units: undefined, 
    ori: 0.0,
    color: 'black', colorSpace: 'rgb',
    fillColor: undefined, borderColor: undefined,
    languageStyle: 'LTR',
    bold: false, italic: false,
    opacity: 1.0,
    padding: 0.0,
    alignment: 'center',
    overflow: 'visible',
    editable: false,
    multiline: true,
    anchor: 'center',
    depth: -7.0 
  });
  
  mouse_type4 = new core.Mouse({
    win: psychoJS.window,
  });
  mouse_type4.mouseClock = new util.Clock();
  // Initialize components for Routine "emaSkipper"
  emaSkipperClock = new util.Clock();
  // Initialize components for Routine "generalLoaderLoop"
  generalLoaderLoopClock = new util.Clock();
  //declare empty lists for all relevant images and the variable sheets for the scene setup
  scenes_list = [];
  notepadImage_list = [];
  scoreboardImage_list = [];
  syringeTypeSheet_list = [];
  stimulusType_list = [];
  // Initialize components for Routine "generalLoader"
  generalLoaderClock = new util.Clock();
  // Initialize components for Routine "syringeLoaderLoop"
  syringeLoaderLoopClock = new util.Clock();
  //declare empty lists for syringe / planet images
  emptySyringes_list = [];
  fullSyringes_list = [];
  syringeColor_list = [];
  
  planet_list = [];
  planetColor_list = [];
  
  
  // Initialize components for Routine "syringeLoader"
  syringeLoaderClock = new util.Clock();
  // Initialize components for Routine "Rules1"
  Rules1Clock = new util.Clock();
  introductionScreen = new visual.ImageStim({
    win : psychoJS.window,
    name : 'introductionScreen', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0, 0], 
    draggable: false,
    size : [1.88, 0.94],
    color : new util.Color([0.0, 0.0, 0.0]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : 0.0 
  });
  continueButton1 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'continueButton1', units : undefined, 
    image : 'resources/Introduction_English/info_button_normal.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0, (- 0.4)], 
    draggable: false,
    size : [0.36, 0.12],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -1.0 
  });
  continueTextBlock = new visual.TextBox({
    win: psychoJS.window,
    name: 'continueTextBlock',
    text: '',
    placeholder: 'Type here...',
    font: 'Arial',
    pos: [0.02, (- 0.4)], 
    draggable: false,
    letterHeight: 0.03,
    lineSpacing: 1.0,
    size: [0.3, (0.06 * yrange)],  units: undefined, 
    ori: 0.0,
    color: [(- 1.0), (- 1.0), (- 1.0)], colorSpace: 'rgb',
    fillColor: undefined, borderColor: undefined,
    languageStyle: 'LTR',
    bold: false, italic: false,
    opacity: 1.0,
    padding: 0.0,
    alignment: 'center',
    overflow: 'visible',
    editable: false,
    multiline: true,
    anchor: 'center',
    depth: -2.0 
  });
  
  continueClick_1 = new core.Mouse({
    win: psychoJS.window,
  });
  continueClick_1.mouseClock = new util.Clock();
  // Initialize components for Routine "Rules2"
  Rules2Clock = new util.Clock();
  introductionScreen_2 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'introductionScreen_2', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0, 0], 
    draggable: false,
    size : [1.88, 0.94],
    color : new util.Color([0.0, 0.0, 0.0]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : 0.0 
  });
  continueButton2 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'continueButton2', units : undefined, 
    image : 'resources/Introduction_English/info_button_normal.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0, (- 0.4)], 
    draggable: false,
    size : [0.36, 0.12],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -1.0 
  });
  continueTextBlock_2 = new visual.TextBox({
    win: psychoJS.window,
    name: 'continueTextBlock_2',
    text: '',
    placeholder: 'Type here...',
    font: 'Arial',
    pos: [0.02, (- 0.4)], 
    draggable: false,
    letterHeight: 0.03,
    lineSpacing: 1.0,
    size: [0.3, (0.06 * yrange)],  units: undefined, 
    ori: 0.0,
    color: [(- 1.0), (- 1.0), (- 1.0)], colorSpace: 'rgb',
    fillColor: undefined, borderColor: undefined,
    languageStyle: 'LTR',
    bold: false, italic: false,
    opacity: 1.0,
    padding: 0.0,
    alignment: 'center',
    overflow: 'visible',
    editable: false,
    multiline: true,
    anchor: 'center',
    depth: -2.0 
  });
  
  continueClick_2 = new core.Mouse({
    win: psychoJS.window,
  });
  continueClick_2.mouseClock = new util.Clock();
  // Initialize components for Routine "Rules3"
  Rules3Clock = new util.Clock();
  introductionScreen_3 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'introductionScreen_3', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0, 0], 
    draggable: false,
    size : [1.88, 0.94],
    color : new util.Color([0.0, 0.0, 0.0]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : 0.0 
  });
  continueButton3 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'continueButton3', units : undefined, 
    image : 'resources/Introduction_English/info_button_normal.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0, (- 0.4)], 
    draggable: false,
    size : [0.36, 0.12],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -1.0 
  });
  continueTextBlock_3 = new visual.TextBox({
    win: psychoJS.window,
    name: 'continueTextBlock_3',
    text: '',
    placeholder: 'Type here...',
    font: 'Arial',
    pos: [0.02, (- 0.4)], 
    draggable: false,
    letterHeight: 0.03,
    lineSpacing: 1.0,
    size: [0.3, (0.06 * yrange)],  units: undefined, 
    ori: 0.0,
    color: [(- 1.0), (- 1.0), (- 1.0)], colorSpace: 'rgb',
    fillColor: undefined, borderColor: undefined,
    languageStyle: 'LTR',
    bold: false, italic: false,
    opacity: 1.0,
    padding: 0.0,
    alignment: 'center',
    overflow: 'visible',
    editable: false,
    multiline: true,
    anchor: 'center',
    depth: -2.0 
  });
  
  continueClick_3 = new core.Mouse({
    win: psychoJS.window,
  });
  continueClick_3.mouseClock = new util.Clock();
  // Initialize components for Routine "Rules4"
  Rules4Clock = new util.Clock();
  introductionScreen_4 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'introductionScreen_4', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0, 0], 
    draggable: false,
    size : [1.88, 0.94],
    color : new util.Color([0.0, 0.0, 0.0]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : 0.0 
  });
  continueButton4 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'continueButton4', units : undefined, 
    image : 'resources/Introduction_English/info_button_normal.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0.4, (- 0.4)], 
    draggable: false,
    size : [0.36, 0.12],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -1.0 
  });
  continueTextBlock_4 = new visual.TextBox({
    win: psychoJS.window,
    name: 'continueTextBlock_4',
    text: '',
    placeholder: 'Type here...',
    font: 'Arial',
    pos: [0.42, (- 0.4)], 
    draggable: false,
    letterHeight: 0.03,
    lineSpacing: 1.0,
    size: [0.3, (0.06 * yrange)],  units: undefined, 
    ori: 0.0,
    color: [(- 1.0), (- 1.0), (- 1.0)], colorSpace: 'rgb',
    fillColor: undefined, borderColor: undefined,
    languageStyle: 'LTR',
    bold: false, italic: false,
    opacity: 1.0,
    padding: 0.0,
    alignment: 'center',
    overflow: 'visible',
    editable: false,
    multiline: true,
    anchor: 'center',
    depth: -2.0 
  });
  
  continueClick_4 = new core.Mouse({
    win: psychoJS.window,
  });
  continueClick_4.mouseClock = new util.Clock();
  // Initialize components for Routine "Rules5"
  Rules5Clock = new util.Clock();
  introductionScreen_5 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'introductionScreen_5', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0, 0], 
    draggable: false,
    size : [1.88, 0.94],
    color : new util.Color([0.0, 0.0, 0.0]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : 0.0 
  });
  continueButton5 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'continueButton5', units : undefined, 
    image : 'resources/Introduction_English/info_button_normal.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0, (- 0.4)], 
    draggable: false,
    size : [0.36, 0.12],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -1.0 
  });
  continueTextBlock_5 = new visual.TextBox({
    win: psychoJS.window,
    name: 'continueTextBlock_5',
    text: '',
    placeholder: 'Type here...',
    font: 'Arial',
    pos: [0.02, (- 0.4)], 
    draggable: false,
    letterHeight: 0.03,
    lineSpacing: 1.0,
    size: [0.3, (0.06 * yrange)],  units: undefined, 
    ori: 0.0,
    color: [(- 1.0), (- 1.0), (- 1.0)], colorSpace: 'rgb',
    fillColor: undefined, borderColor: undefined,
    languageStyle: 'LTR',
    bold: false, italic: false,
    opacity: 1.0,
    padding: 0.0,
    alignment: 'center',
    overflow: 'visible',
    editable: false,
    multiline: true,
    anchor: 'center',
    depth: -2.0 
  });
  
  continueClick_5 = new core.Mouse({
    win: psychoJS.window,
  });
  continueClick_5.mouseClock = new util.Clock();
  // Initialize components for Routine "Rules6"
  Rules6Clock = new util.Clock();
  introductionScreen_6 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'introductionScreen_6', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0, 0], 
    draggable: false,
    size : [1.79, 0.92],
    color : new util.Color([0.0, 0.0, 0.0]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : 0.0 
  });
  continueButton6 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'continueButton6', units : undefined, 
    image : 'resources/Introduction_English/info_button_normal.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0, (- 0.4)], 
    draggable: false,
    size : [0.36, 0.12],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -1.0 
  });
  continueTextBlock_6 = new visual.TextBox({
    win: psychoJS.window,
    name: 'continueTextBlock_6',
    text: '',
    placeholder: 'Type here...',
    font: 'Arial',
    pos: [0.02, (- 0.4)], 
    draggable: false,
    letterHeight: 0.03,
    lineSpacing: 1.0,
    size: [0.3, (0.06 * yrange)],  units: undefined, 
    ori: 0.0,
    color: [(- 1.0), (- 1.0), (- 1.0)], colorSpace: 'rgb',
    fillColor: undefined, borderColor: undefined,
    languageStyle: 'LTR',
    bold: false, italic: false,
    opacity: 1.0,
    padding: 0.0,
    alignment: 'center',
    overflow: 'visible',
    editable: false,
    multiline: true,
    anchor: 'center',
    depth: -2.0 
  });
  
  continueClick_6 = new core.Mouse({
    win: psychoJS.window,
  });
  continueClick_6.mouseClock = new util.Clock();
  // Initialize components for Routine "Rules7"
  Rules7Clock = new util.Clock();
  introductionScreen_7 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'introductionScreen_7', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0, 0], 
    draggable: false,
    size : [1.88, 0.94],
    color : new util.Color([0.0, 0.0, 0.0]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : 0.0 
  });
  continueButton7 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'continueButton7', units : undefined, 
    image : 'resources/Introduction_English/info_button_normal.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0, (- 0.4)], 
    draggable: false,
    size : [0.36, 0.12],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -1.0 
  });
  continueTextBlock_7 = new visual.TextBox({
    win: psychoJS.window,
    name: 'continueTextBlock_7',
    text: '',
    placeholder: 'Type here...',
    font: 'Arial',
    pos: [0.02, (- 0.4)], 
    draggable: false,
    letterHeight: 0.03,
    lineSpacing: 1.0,
    size: [0.3, (0.06 * yrange)],  units: undefined, 
    ori: 0.0,
    color: [(- 1.0), (- 1.0), (- 1.0)], colorSpace: 'rgb',
    fillColor: undefined, borderColor: undefined,
    languageStyle: 'LTR',
    bold: false, italic: false,
    opacity: 1.0,
    padding: 0.0,
    alignment: 'center',
    overflow: 'visible',
    editable: false,
    multiline: true,
    anchor: 'center',
    depth: -2.0 
  });
  
  continueClick_7 = new core.Mouse({
    win: psychoJS.window,
  });
  continueClick_7.mouseClock = new util.Clock();
  // Initialize components for Routine "Rules8"
  Rules8Clock = new util.Clock();
  introductionScreen_8 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'introductionScreen_8', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0, 0], 
    draggable: false,
    size : [1.88, 0.94],
    color : new util.Color([0.0, 0.0, 0.0]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : 0.0 
  });
  continueButton8 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'continueButton8', units : undefined, 
    image : 'resources/Introduction_English/info_button_normal.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0.6, (- 0.4)], 
    draggable: false,
    size : [0.36, 0.12],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -1.0 
  });
  continueTextBlock_8 = new visual.TextBox({
    win: psychoJS.window,
    name: 'continueTextBlock_8',
    text: '',
    placeholder: 'Type here...',
    font: 'Arial',
    pos: [0.62, (- 0.4)], 
    draggable: false,
    letterHeight: 0.03,
    lineSpacing: 1.0,
    size: [0.3, (0.06 * yrange)],  units: undefined, 
    ori: 0.0,
    color: [(- 1.0), (- 1.0), (- 1.0)], colorSpace: 'rgb',
    fillColor: undefined, borderColor: undefined,
    languageStyle: 'LTR',
    bold: false, italic: false,
    opacity: 1.0,
    padding: 0.0,
    alignment: 'center',
    overflow: 'visible',
    editable: false,
    multiline: true,
    anchor: 'center',
    depth: -2.0 
  });
  
  continueClick_8 = new core.Mouse({
    win: psychoJS.window,
  });
  continueClick_8.mouseClock = new util.Clock();
  // Initialize components for Routine "Rules9"
  Rules9Clock = new util.Clock();
  introductionScreen_9 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'introductionScreen_9', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0, 0], 
    draggable: false,
    size : [1.88, 0.94],
    color : new util.Color([0.0, 0.0, 0.0]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : 0.0 
  });
  continueButton9 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'continueButton9', units : undefined, 
    image : 'resources/Introduction_English/info_button_normal.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0.75, (- 0.4)], 
    draggable: false,
    size : [0.36, 0.12],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -1.0 
  });
  continueTextBlock_9 = new visual.TextBox({
    win: psychoJS.window,
    name: 'continueTextBlock_9',
    text: '',
    placeholder: 'Type here...',
    font: 'Arial',
    pos: [0.75, (- 0.4)], 
    draggable: false,
    letterHeight: 0.03,
    lineSpacing: 1.0,
    size: [0.3, (0.06 * yrange)],  units: undefined, 
    ori: 0.0,
    color: [(- 1.0), (- 1.0), (- 1.0)], colorSpace: 'rgb',
    fillColor: undefined, borderColor: undefined,
    languageStyle: 'LTR',
    bold: false, italic: false,
    opacity: 1.0,
    padding: 0.0,
    alignment: 'center',
    overflow: 'visible',
    editable: false,
    multiline: true,
    anchor: 'center',
    depth: -2.0 
  });
  
  continueClick_9 = new core.Mouse({
    win: psychoJS.window,
  });
  continueClick_9.mouseClock = new util.Clock();
  // Initialize components for Routine "Rules10"
  Rules10Clock = new util.Clock();
  introductionScreen_10 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'introductionScreen_10', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0, 0], 
    draggable: false,
    size : [1.88, 0.94],
    color : new util.Color([0.0, 0.0, 0.0]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : 0.0 
  });
  continueButton10 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'continueButton10', units : undefined, 
    image : 'resources/Introduction_English/info_button_normal.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0, (- 0.4)], 
    draggable: false,
    size : [0.36, 0.12],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -1.0 
  });
  continueTextBlock_10 = new visual.TextBox({
    win: psychoJS.window,
    name: 'continueTextBlock_10',
    text: '',
    placeholder: 'Type here...',
    font: 'Arial',
    pos: [0.02, (- 0.4)], 
    draggable: false,
    letterHeight: 0.03,
    lineSpacing: 1.0,
    size: [0.3, (0.06 * yrange)],  units: undefined, 
    ori: 0.0,
    color: [(- 1.0), (- 1.0), (- 1.0)], colorSpace: 'rgb',
    fillColor: undefined, borderColor: undefined,
    languageStyle: 'LTR',
    bold: false, italic: false,
    opacity: 1.0,
    padding: 0.0,
    alignment: 'center',
    overflow: 'visible',
    editable: false,
    multiline: true,
    anchor: 'center',
    depth: -2.0 
  });
  
  continueClick_10 = new core.Mouse({
    win: psychoJS.window,
  });
  continueClick_10.mouseClock = new util.Clock();
  // Initialize components for Routine "Rules11"
  Rules11Clock = new util.Clock();
  introductionScreen_11 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'introductionScreen_11', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0, 0], 
    draggable: false,
    size : [1.88, 0.94],
    color : new util.Color([0.0, 0.0, 0.0]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : 0.0 
  });
  continueButton10_2 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'continueButton10_2', units : undefined, 
    image : 'resources/Introduction_English/info_button_normal.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0, (- 0.4)], 
    draggable: false,
    size : [0.36, 0.12],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -1.0 
  });
  continueTextBlock_11 = new visual.TextBox({
    win: psychoJS.window,
    name: 'continueTextBlock_11',
    text: '',
    placeholder: 'Type here...',
    font: 'Arial',
    pos: [0.02, (- 0.4)], 
    draggable: false,
    letterHeight: 0.03,
    lineSpacing: 1.0,
    size: [0.3, (0.06 * yrange)],  units: undefined, 
    ori: 0.0,
    color: [(- 1.0), (- 1.0), (- 1.0)], colorSpace: 'rgb',
    fillColor: undefined, borderColor: undefined,
    languageStyle: 'LTR',
    bold: false, italic: false,
    opacity: 1.0,
    padding: 0.0,
    alignment: 'center',
    overflow: 'visible',
    editable: false,
    multiline: true,
    anchor: 'center',
    depth: -2.0 
  });
  
  continueClick_11 = new core.Mouse({
    win: psychoJS.window,
  });
  continueClick_11.mouseClock = new util.Clock();
  // Initialize components for Routine "Rules1_space"
  Rules1_spaceClock = new util.Clock();
  introductionScreen_12 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'introductionScreen_12', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0, 0], 
    draggable: false,
    size : [1.88, 0.94],
    color : new util.Color([0.0, 0.0, 0.0]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : 0.0 
  });
  continueButton1_2 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'continueButton1_2', units : undefined, 
    image : 'resources/Introduction_English/info_button_normal.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0, (- 0.4)], 
    draggable: false,
    size : [0.36, 0.12],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -1.0 
  });
  continueTextBlock_12 = new visual.TextBox({
    win: psychoJS.window,
    name: 'continueTextBlock_12',
    text: '',
    placeholder: 'Type here...',
    font: 'Arial',
    pos: [0.02, (- 0.4)], 
    draggable: false,
    letterHeight: 0.03,
    lineSpacing: 1.0,
    size: [0.3, (0.06 * yrange)],  units: undefined, 
    ori: 0.0,
    color: [(- 1.0), (- 1.0), (- 1.0)], colorSpace: 'rgb',
    fillColor: undefined, borderColor: undefined,
    languageStyle: 'LTR',
    bold: false, italic: false,
    opacity: 1.0,
    padding: 0.0,
    alignment: 'center',
    overflow: 'visible',
    editable: false,
    multiline: true,
    anchor: 'center',
    depth: -2.0 
  });
  
  continueClick_12 = new core.Mouse({
    win: psychoJS.window,
  });
  continueClick_12.mouseClock = new util.Clock();
  // Initialize components for Routine "Rules2_space"
  Rules2_spaceClock = new util.Clock();
  introductionScreen_13 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'introductionScreen_13', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0, 0], 
    draggable: false,
    size : [1.88, 0.94],
    color : new util.Color([0.0, 0.0, 0.0]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : 0.0 
  });
  continueButton2_2 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'continueButton2_2', units : undefined, 
    image : 'resources/Introduction_English/info_button_normal.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0, (- 0.4)], 
    draggable: false,
    size : [0.36, 0.12],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -1.0 
  });
  continueTextBlock_13 = new visual.TextBox({
    win: psychoJS.window,
    name: 'continueTextBlock_13',
    text: '',
    placeholder: 'Type here...',
    font: 'Arial',
    pos: [0.02, (- 0.4)], 
    draggable: false,
    letterHeight: 0.03,
    lineSpacing: 1.0,
    size: [0.3, (0.06 * yrange)],  units: undefined, 
    ori: 0.0,
    color: [(- 1.0), (- 1.0), (- 1.0)], colorSpace: 'rgb',
    fillColor: undefined, borderColor: undefined,
    languageStyle: 'LTR',
    bold: false, italic: false,
    opacity: 1.0,
    padding: 0.0,
    alignment: 'center',
    overflow: 'visible',
    editable: false,
    multiline: true,
    anchor: 'center',
    depth: -2.0 
  });
  
  continueClick_13 = new core.Mouse({
    win: psychoJS.window,
  });
  continueClick_13.mouseClock = new util.Clock();
  // Initialize components for Routine "Rules3_space"
  Rules3_spaceClock = new util.Clock();
  introductionScreen_14 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'introductionScreen_14', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0, 0], 
    draggable: false,
    size : [1.88, 0.94],
    color : new util.Color([0.0, 0.0, 0.0]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : 0.0 
  });
  continueButton3_2 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'continueButton3_2', units : undefined, 
    image : 'resources/Introduction_English/info_button_normal.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0, (- 0.4)], 
    draggable: false,
    size : [0.36, 0.12],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -1.0 
  });
  continueTextBlock_14 = new visual.TextBox({
    win: psychoJS.window,
    name: 'continueTextBlock_14',
    text: '',
    placeholder: 'Type here...',
    font: 'Arial',
    pos: [0.02, (- 0.4)], 
    draggable: false,
    letterHeight: 0.03,
    lineSpacing: 1.0,
    size: [0.3, (0.06 * yrange)],  units: undefined, 
    ori: 0.0,
    color: [(- 1.0), (- 1.0), (- 1.0)], colorSpace: 'rgb',
    fillColor: undefined, borderColor: undefined,
    languageStyle: 'LTR',
    bold: false, italic: false,
    opacity: 1.0,
    padding: 0.0,
    alignment: 'center',
    overflow: 'visible',
    editable: false,
    multiline: true,
    anchor: 'center',
    depth: -2.0 
  });
  
  continueClick_14 = new core.Mouse({
    win: psychoJS.window,
  });
  continueClick_14.mouseClock = new util.Clock();
  // Initialize components for Routine "Rules4_space"
  Rules4_spaceClock = new util.Clock();
  introductionScreen_15 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'introductionScreen_15', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0, 0], 
    draggable: false,
    size : [1.88, 0.94],
    color : new util.Color([0.0, 0.0, 0.0]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : 0.0 
  });
  continueButton4_2 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'continueButton4_2', units : undefined, 
    image : 'resources/Introduction_English/info_button_normal.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0.4, (- 0.4)], 
    draggable: false,
    size : [0.36, 0.12],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -1.0 
  });
  continueTextBlock_15 = new visual.TextBox({
    win: psychoJS.window,
    name: 'continueTextBlock_15',
    text: '',
    placeholder: 'Type here...',
    font: 'Arial',
    pos: [0.42, (- 0.4)], 
    draggable: false,
    letterHeight: 0.03,
    lineSpacing: 1.0,
    size: [0.3, (0.06 * yrange)],  units: undefined, 
    ori: 0.0,
    color: [(- 1.0), (- 1.0), (- 1.0)], colorSpace: 'rgb',
    fillColor: undefined, borderColor: undefined,
    languageStyle: 'LTR',
    bold: false, italic: false,
    opacity: 1.0,
    padding: 0.0,
    alignment: 'center',
    overflow: 'visible',
    editable: false,
    multiline: true,
    anchor: 'center',
    depth: -2.0 
  });
  
  continueClick_15 = new core.Mouse({
    win: psychoJS.window,
  });
  continueClick_15.mouseClock = new util.Clock();
  // Initialize components for Routine "Introduction"
  IntroductionClock = new util.Clock();
  titleScreen = new visual.ImageStim({
    win : psychoJS.window,
    name : 'titleScreen', units : undefined, 
    image : 'resources/Introduction_English/TitleScreen.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0, 0], 
    draggable: false,
    size : [1.88, 0.94],
    color : new util.Color([0.0, 0.0, 0.0]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : 0.0 
  });
  playButton = new visual.ImageStim({
    win : psychoJS.window,
    name : 'playButton', units : undefined, 
    image : 'resources/Introduction_English/info_button_normal.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0, (- 0.4)], 
    draggable: false,
    size : [0.36, 0.12],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -1.0 
  });
  playTextBlock = new visual.TextBox({
    win: psychoJS.window,
    name: 'playTextBlock',
    text: '',
    placeholder: 'Type here...',
    font: 'Arial',
    pos: [0.02, (- 0.4)], 
    draggable: false,
    letterHeight: 0.03,
    lineSpacing: 1.0,
    size: [0.3, (0.06 * yrange)],  units: undefined, 
    ori: 0.0,
    color: [(- 1.0), (- 1.0), (- 1.0)], colorSpace: 'rgb',
    fillColor: undefined, borderColor: undefined,
    languageStyle: 'LTR',
    bold: false, italic: false,
    opacity: 1.0,
    padding: 0.0,
    alignment: 'center',
    overflow: 'visible',
    editable: false,
    multiline: true,
    anchor: 'center',
    depth: -2.0 
  });
  
  playClick = new core.Mouse({
    win: psychoJS.window,
  });
  playClick.mouseClock = new util.Clock();
  // Initialize components for Routine "IntroductionButtonPressed"
  IntroductionButtonPressedClock = new util.Clock();
  titleScreen_2 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'titleScreen_2', units : undefined, 
    image : 'resources/Introduction_English/TitleScreen.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0, 0], 
    draggable: false,
    size : [1.88, 0.94],
    color : new util.Color([0.0, 0.0, 0.0]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : 0.0 
  });
  playButton_2 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'playButton_2', units : undefined, 
    image : 'resources/Introduction_English/info_button_pressed.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0, (- 0.4)], 
    draggable: false,
    size : [0.36, 0.12],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -1.0 
  });
  playTextBlock_2 = new visual.TextBox({
    win: psychoJS.window,
    name: 'playTextBlock_2',
    text: '',
    placeholder: 'Type here...',
    font: 'Arial',
    pos: [0.02, (- 0.4)], 
    draggable: false,
    letterHeight: 0.03,
    lineSpacing: 1.0,
    size: [0.3, (0.06 * yrange)],  units: undefined, 
    ori: 0.0,
    color: [(- 1.0), (- 1.0), (- 1.0)], colorSpace: 'rgb',
    fillColor: undefined, borderColor: undefined,
    languageStyle: 'LTR',
    bold: false, italic: false,
    opacity: 1.0,
    padding: 0.0,
    alignment: 'center',
    overflow: 'visible',
    editable: false,
    multiline: true,
    anchor: 'center',
    depth: -2.0 
  });
  
  // Initialize components for Routine "beginningScreen"
  beginningScreenClock = new util.Clock();
  emptyBackground_4 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'emptyBackground_4', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0, 0], 
    draggable: false,
    size : [2, 1],
    color : new util.Color([0.0, 0.0, 0.0]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : 0.0 
  });
  languageText_4 = new visual.TextStim({
    win: psychoJS.window,
    name: 'languageText_4',
    text: '',
    font: 'Open Sans',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.1,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('black'),  opacity: undefined,
    depth: -1.0 
  });
  
  // Initialize components for Routine "SetupTheScene"
  SetupTheSceneClock = new util.Clock();
  backgroundImage = new visual.ImageStim({
    win : psychoJS.window,
    name : 'backgroundImage', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0, 0], 
    draggable: false,
    size : [1.92, 0.96],
    color : new util.Color([0.0, 0.0, 0.0]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -1.0 
  });
  leftNotepad = new visual.ImageStim({
    win : psychoJS.window,
    name : 'leftNotepad', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0, 0], 
    draggable: false,
    size : 1.0,
    color : new util.Color([0.0, 0.0, 0.0]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -2.0 
  });
  rightNotepad = new visual.ImageStim({
    win : psychoJS.window,
    name : 'rightNotepad', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0, 0], 
    draggable: false,
    size : 1.0,
    color : new util.Color([0.0, 0.0, 0.0]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -3.0 
  });
  scoreboardImage = new visual.ImageStim({
    win : psychoJS.window,
    name : 'scoreboardImage', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [((- 0.711) - scoreboardAdjustingX), (0.335 + scoreboardAdjustingY)], 
    draggable: false,
    size : [(0.5 * scoreboardAdjustingSizeX), (0.3 * scoreboardAdjustingSizeY)],
    color : new util.Color([0.0, 0.0, 0.0]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -4.0 
  });
  // Initialize components for Routine "trialSetup"
  trialSetupClock = new util.Clock();
  // Run 'Begin Experiment' code from TrialSetupCode
  //declare empty list for all correct choices
  correctChoicesList = [];
  currentTrial = 0; //start with first trial = 0
  
  // the participant determines in the first trial which control type she uses for the
  // rest of this playthrough by simply using one type. The other control type
  // will be disabled for the remaining trials, to maintain comparability.
  cond_key = true;
  cond_touch = true;
  
  
  
  
  rewardBackgroundCircle = new visual.Polygon({
    win: psychoJS.window, name: 'rewardBackgroundCircle', 
    edges: 100, size:[0.2, 0.2],
    ori: 0.0, 
    pos: [0, 0], 
    draggable: false, 
    anchor: 'center', 
    lineWidth: 5.0, 
    lineColor: new util.Color('black'), 
    fillColor: new util.Color('white'), 
    colorSpace: 'rgb', 
    opacity: undefined, 
    depth: -1, 
    interpolate: true, 
  });
  
  leftSyringe = new visual.ImageStim({
    win : psychoJS.window,
    name : 'leftSyringe', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0, 0], 
    draggable: false,
    size : 1.0,
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -2.0 
  });
  rightSyringe = new visual.ImageStim({
    win : psychoJS.window,
    name : 'rightSyringe', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0, 0], 
    draggable: false,
    size : 1.0,
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -3.0 
  });
  leftNoteText = new visual.TextBox({
    win: psychoJS.window,
    name: 'leftNoteText',
    text: '',
    placeholder: 'Type here...',
    font: 'Arial',
    pos: [0, 0], 
    draggable: false,
    letterHeight: 0.07,
    lineSpacing: 1.0,
    size: 1.0,  units: undefined, 
    ori: 0.0,
    color: 'black', colorSpace: 'rgb',
    fillColor: undefined, borderColor: undefined,
    languageStyle: 'LTR',
    bold: false, italic: false,
    opacity: undefined,
    padding: 0.0,
    alignment: 'center',
    overflow: 'visible',
    editable: false,
    multiline: true,
    anchor: 'center',
    depth: -4.0 
  });
  
  rightNoteText = new visual.TextBox({
    win: psychoJS.window,
    name: 'rightNoteText',
    text: '',
    placeholder: 'Type here...',
    font: 'Arial',
    pos: [0, 0], 
    draggable: false,
    letterHeight: 0.07,
    lineSpacing: 1.0,
    size: 1.0,  units: undefined, 
    ori: 0.0,
    color: 'black', colorSpace: 'rgb',
    fillColor: undefined, borderColor: undefined,
    languageStyle: 'LTR',
    bold: false, italic: false,
    opacity: undefined,
    padding: 0.0,
    alignment: 'center',
    overflow: 'visible',
    editable: false,
    multiline: true,
    anchor: 'center',
    depth: -5.0 
  });
  
  scoreBoardTextbox = new visual.TextBox({
    win: psychoJS.window,
    name: 'scoreBoardTextbox',
    text: '',
    placeholder: 'Type here...',
    font: 'Arial',
    pos: [(- 0.88), 0.405], 
    draggable: false,
    letterHeight: 0.042,
    lineSpacing: 1.0,
    size: [0.5, 0.3],  units: undefined, 
    ori: 0.0,
    color: 'black', colorSpace: 'rgb',
    fillColor: undefined, borderColor: undefined,
    languageStyle: 'LTR',
    bold: false, italic: false,
    opacity: undefined,
    padding: 0.0,
    alignment: 'top-left',
    overflow: 'visible',
    editable: false,
    multiline: true,
    anchor: 'top-left',
    depth: -6.0 
  });
  
  syringeChoice = new core.Mouse({
    win: psychoJS.window,
  });
  syringeChoice.mouseClock = new util.Clock();
  keyChoice = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "trialFeedback"
  trialFeedbackClock = new util.Clock();
  rewardBackgroundCircle_2 = new visual.Polygon({
    win: psychoJS.window, name: 'rewardBackgroundCircle_2', 
    edges: 100, size:[0.2, 0.2],
    ori: 0.0, 
    pos: [0, 0], 
    draggable: false, 
    anchor: 'center', 
    lineWidth: 5.0, 
    lineColor: new util.Color('black'), 
    fillColor: new util.Color('white'), 
    colorSpace: 'rgb', 
    opacity: undefined, 
    depth: -1, 
    interpolate: true, 
  });
  
  leftSyringe_2 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'leftSyringe_2', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0, 0], 
    draggable: false,
    size : 1.0,
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -2.0 
  });
  rightSyringe_2 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'rightSyringe_2', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0, 0], 
    draggable: false,
    size : 1.0,
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -3.0 
  });
  leftNoteText_2 = new visual.TextBox({
    win: psychoJS.window,
    name: 'leftNoteText_2',
    text: '',
    placeholder: 'Type here...',
    font: 'Arial',
    pos: leftNoteTextPos, 
    draggable: false,
    letterHeight: 0.07,
    lineSpacing: 1.0,
    size: leftNoteTextSize,  units: undefined, 
    ori: 0.0,
    color: 'white', colorSpace: 'rgb',
    fillColor: undefined, borderColor: undefined,
    languageStyle: 'LTR',
    bold: false, italic: false,
    opacity: undefined,
    padding: 0.0,
    alignment: 'center',
    overflow: 'visible',
    editable: false,
    multiline: true,
    anchor: 'center',
    depth: -4.0 
  });
  
  rightNoteText_2 = new visual.TextBox({
    win: psychoJS.window,
    name: 'rightNoteText_2',
    text: '',
    placeholder: 'Type here...',
    font: 'Arial',
    pos: rightNoteTextPos, 
    draggable: false,
    letterHeight: 0.07,
    lineSpacing: 1.0,
    size: rightNoteTextSize,  units: undefined, 
    ori: 0.0,
    color: 'white', colorSpace: 'rgb',
    fillColor: undefined, borderColor: undefined,
    languageStyle: 'LTR',
    bold: false, italic: false,
    opacity: undefined,
    padding: 0.0,
    alignment: 'center',
    overflow: 'visible',
    editable: false,
    multiline: true,
    anchor: 'center',
    depth: -5.0 
  });
  
  scoreBoardTextbox_2 = new visual.TextBox({
    win: psychoJS.window,
    name: 'scoreBoardTextbox_2',
    text: '',
    placeholder: 'Type here...',
    font: 'Arial',
    pos: [(- 0.88), 0.405], 
    draggable: false,
    letterHeight: 0.042,
    lineSpacing: 1.0,
    size: [0.5, 0.3],  units: undefined, 
    ori: 0.0,
    color: 'black', colorSpace: 'rgb',
    fillColor: undefined, borderColor: undefined,
    languageStyle: 'LTR',
    bold: false, italic: false,
    opacity: undefined,
    padding: 0.0,
    alignment: 'top-left',
    overflow: 'visible',
    editable: false,
    multiline: true,
    anchor: 'top-left',
    depth: -6.0 
  });
  
  leftLabFeedback_2 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'leftLabFeedback_2', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0, 0], 
    draggable: false,
    size : 1.0,
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -7.0 
  });
  rightLabFeedback_2 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'rightLabFeedback_2', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0, 0], 
    draggable: false,
    size : 1.0,
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -8.0 
  });
  // Initialize components for Routine "trialOutput"
  trialOutputClock = new util.Clock();
  leftNotepad_3 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'leftNotepad_3', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0, 0], 
    draggable: false,
    size : 1.0,
    color : new util.Color([0.0, 0.0, 0.0]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -2.0 
  });
  rightNotepad_3 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'rightNotepad_3', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0, 0], 
    draggable: false,
    size : 1.0,
    color : new util.Color([0.0, 0.0, 0.0]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -3.0 
  });
  leftSyringe_5 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'leftSyringe_5', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0, 0], 
    draggable: false,
    size : 1.0,
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -4.0 
  });
  rightSyringe_5 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'rightSyringe_5', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0, 0], 
    draggable: false,
    size : 1.0,
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -5.0 
  });
  coinCircle_3 = new visual.Polygon({
    win: psychoJS.window, name: 'coinCircle_3', 
    edges: 100, size:[1.0, 1.0],
    ori: 0.0, 
    pos: [0, 0], 
    draggable: false, 
    anchor: 'center', 
    lineWidth: 1.0, 
    lineColor: new util.Color('white'), 
    fillColor: new util.Color('white'), 
    colorSpace: 'rgb', 
    opacity: undefined, 
    depth: -6, 
    interpolate: true, 
  });
  
  rewardImage_3 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'rewardImage_3', units : undefined, 
    image : 'resources/coin.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [(- 0.0035), 0], 
    draggable: false,
    size : 1.0,
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -7.0 
  });
  leftNoteText_4 = new visual.TextBox({
    win: psychoJS.window,
    name: 'leftNoteText_4',
    text: '',
    placeholder: 'Type here...',
    font: 'Arial',
    pos: [0, 0], 
    draggable: false,
    letterHeight: 0.07,
    lineSpacing: 1.0,
    size: 1.0,  units: undefined, 
    ori: 0.0,
    color: 'white', colorSpace: 'rgb',
    fillColor: undefined, borderColor: undefined,
    languageStyle: 'LTR',
    bold: false, italic: false,
    opacity: undefined,
    padding: 0.0,
    alignment: 'center',
    overflow: 'visible',
    editable: false,
    multiline: true,
    anchor: 'center',
    depth: -8.0 
  });
  
  rightNoteText_4 = new visual.TextBox({
    win: psychoJS.window,
    name: 'rightNoteText_4',
    text: '',
    placeholder: 'Type here...',
    font: 'Arial',
    pos: [0, 0], 
    draggable: false,
    letterHeight: 0.07,
    lineSpacing: 1.0,
    size: 1.0,  units: undefined, 
    ori: 0.0,
    color: 'white', colorSpace: 'rgb',
    fillColor: undefined, borderColor: undefined,
    languageStyle: 'LTR',
    bold: false, italic: false,
    opacity: undefined,
    padding: 0.0,
    alignment: 'center',
    overflow: 'visible',
    editable: false,
    multiline: true,
    anchor: 'center',
    depth: -9.0 
  });
  
  scoreBoardTextbox_5 = new visual.TextBox({
    win: psychoJS.window,
    name: 'scoreBoardTextbox_5',
    text: '',
    placeholder: 'Type here...',
    font: 'Arial',
    pos: [(- 0.88), 0.405], 
    draggable: false,
    letterHeight: 0.042,
    lineSpacing: 1.0,
    size: [0.5, 0.3],  units: undefined, 
    ori: 0.0,
    color: 'black', colorSpace: 'rgb',
    fillColor: undefined, borderColor: undefined,
    languageStyle: 'LTR',
    bold: false, italic: false,
    opacity: undefined,
    padding: 0.0,
    alignment: 'top-left',
    overflow: 'visible',
    editable: false,
    multiline: true,
    anchor: 'top-left',
    depth: -10.0 
  });
  
  // Initialize components for Routine "endingScreen"
  endingScreenClock = new util.Clock();
  emptyBackground_3 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'emptyBackground_3', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0, 0], 
    draggable: false,
    size : [2, 1],
    color : new util.Color([0.0, 0.0, 0.0]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -1.0 
  });
  languageText_3 = new visual.TextStim({
    win: psychoJS.window,
    name: 'languageText_3',
    text: '',
    font: 'Open Sans',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.1,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('black'),  opacity: undefined,
    depth: -2.0 
  });
  
  // Initialize components for Routine "deleteTheScene"
  deleteTheSceneClock = new util.Clock();
  if(currentStimulusType === 'pathogen'){
       endGameButtonPosition = [0.6, -0.3];
       endGameTextBoxPosition = [0.62, -0.3];
  }
  else{
      endGameButtonPosition = [0.75, -0.4];
      endGameTextBoxPosition = [0.76, -0.4];
  }
  gallery = new visual.ImageStim({
    win : psychoJS.window,
    name : 'gallery', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0, 0], 
    draggable: false,
    size : [1.88, 0.94],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -1.0 
  });
  galleryTextBox = new visual.TextBox({
    win: psychoJS.window,
    name: 'galleryTextBox',
    text: '',
    placeholder: 'Type here...',
    font: 'Arial',
    pos: [0, 0.4], 
    draggable: false,
    letterHeight: 0.04,
    lineSpacing: 1.0,
    size: [0.6, 0.3],  units: undefined, 
    ori: 0.0,
    color: 'white', colorSpace: 'rgb',
    fillColor: undefined, borderColor: undefined,
    languageStyle: 'LTR',
    bold: false, italic: false,
    opacity: undefined,
    padding: 0.0,
    alignment: 'center',
    overflow: 'visible',
    editable: false,
    multiline: true,
    anchor: 'center',
    depth: -2.0 
  });
  
  endGameButton = new visual.ImageStim({
    win : psychoJS.window,
    name : 'endGameButton', units : undefined, 
    image : 'resources/Introduction_English/info_button_normal.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : endGameButtonPosition, 
    draggable: true,
    size : [0.36, 0.12],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -3.0 
  });
  endGameTextBox = new visual.TextBox({
    win: psychoJS.window,
    name: 'endGameTextBox',
    text: '',
    placeholder: 'Type here...',
    font: 'Arial',
    pos: endGameTextBoxPosition, 
    draggable: false,
    letterHeight: 0.03,
    lineSpacing: 1.0,
    size: [0.3, (0.07 * yrange)],  units: undefined, 
    ori: 0.0,
    color: [(- 1.0), (- 1.0), (- 1.0)], colorSpace: 'rgb',
    fillColor: undefined, borderColor: undefined,
    languageStyle: 'LTR',
    bold: false, italic: false,
    opacity: 1.0,
    padding: 0.0,
    alignment: 'center',
    overflow: 'visible',
    editable: false,
    multiline: true,
    anchor: 'center',
    depth: -4.0 
  });
  
  lastClickofGame = new core.Mouse({
    win: psychoJS.window,
  });
  lastClickofGame.mouseClock = new util.Clock();
  // Initialize components for Routine "savingData"
  savingDataClock = new util.Clock();
  // Create some handy timers
  globalClock = new util.Clock();  // to track the time since experiment started
  routineTimer = new util.CountdownTimer();  // to track time remaining of each (non-slip) routine
  
  return Scheduler.Event.NEXT;
}


var t;
var frameN;
var continueRoutine;
var routineForceEnded;
var shelf_extractMaxDurationReached;
var shelf_extractMaxDuration;
var shelf_extractComponents;
function shelf_extractRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'shelf_extract' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    shelf_extractClock.reset();
    routineTimer.reset();
    shelf_extractMaxDurationReached = false;
    // update component parameters for each repeat
    // in case the text is not shown, the routine doesn't end itself.
    if ( !showLocation ) {
        continueRoutine = false;
    }
    textbox_location.setText(locationText);
    // some browser prevent to query this info earlier in code, therefore it is located in 
    // section Begin Routine 
     
    // One Function to rule them all, One Function to find them, One Function to bring  
    // them all, and in the darkness bind them 
    function getBrowser() { 
      const ua = navigator.userAgent; 
     
      if (ua.includes("Firefox")) return "Firefox"; 
      if (ua.includes("Edg")) return "Edge";          // Chromium Edge 
      if (ua.includes("Chrome")) return "Chrome"; 
      if (ua.includes("Safari")) return "Safari"; 
      if (ua.includes("OPR") || ua.includes("Opera")) return "Opera"; 
     
      return "Unknown"; 
    } 
     
    psychoJS.experiment.addData("Browser: ", getBrowser());
    shelf_extractMaxDuration = null
    // keep track of which components have finished
    shelf_extractComponents = [];
    shelf_extractComponents.push(textbox_location);
    
    shelf_extractComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function shelf_extractRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'shelf_extract' ---
    // get current time
    t = shelf_extractClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *textbox_location* updates
    if ((showLocation) && textbox_location.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      textbox_location.tStart = t;  // (not accounting for frame time here)
      textbox_location.frameNStart = frameN;  // exact frame index
      
      textbox_location.setAutoDraw(true);
    }
    
    
    // if textbox_location is active this frame...
    if (textbox_location.status === PsychoJS.Status.STARTED) {
    }
    
    if (textbox_location.status === PsychoJS.Status.STARTED && t >= (textbox_location.tStart + 3)) {
      // keep track of stop time/frame for later
      textbox_location.tStop = t;  // not accounting for scr refresh
      textbox_location.frameNStop = frameN;  // exact frame index
      // update status
      textbox_location.status = PsychoJS.Status.FINISHED;
      textbox_location.setAutoDraw(false);
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    shelf_extractComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function shelf_extractRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'shelf_extract' ---
    shelf_extractComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    // the Routine "shelf_extract" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var initializingMaxDurationReached;
var initializingMaxDuration;
var initializingComponents;
function initializingRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'initializing' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    initializingClock.reset();
    routineTimer.reset();
    initializingMaxDurationReached = false;
    // update component parameters for each repeat
    psychoJS.experiment.addData('initializing.started', globalClock.getTime());
    initializingMaxDuration = null
    // keep track of which components have finished
    initializingComponents = [];
    
    initializingComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function initializingRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'initializing' ---
    // get current time
    t = initializingClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    initializingComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function initializingRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'initializing' ---
    initializingComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('initializing.stopped', globalClock.getTime());
    // the Routine "initializing" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var chooseTheLanguage;
function chooseTheLanguageLoopBegin(chooseTheLanguageLoopScheduler, snapshot) {
  return async function() {
    TrialHandler.fromSnapshot(snapshot); // update internal variables (.thisN etc) of the loop
    
    // set up handler to look after randomisation of conditions etc
    chooseTheLanguage = new TrialHandler({
      psychoJS: psychoJS,
      nReps: neverPlayed, method: TrialHandler.Method.SEQUENTIAL,
      extraInfo: expInfo, originPath: undefined,
      trialList: undefined,
      seed: undefined, name: 'chooseTheLanguage'
    });
    psychoJS.experiment.addLoop(chooseTheLanguage); // add the loop to the experiment
    currentLoop = chooseTheLanguage;  // we're now the current loop
    
    // Schedule all the trials in the trialList:
    chooseTheLanguage.forEach(function() {
      snapshot = chooseTheLanguage.getSnapshot();
    
      chooseTheLanguageLoopScheduler.add(importConditions(snapshot));
      chooseTheLanguageLoopScheduler.add(chooseLanguageRoutineBegin(snapshot));
      chooseTheLanguageLoopScheduler.add(chooseLanguageRoutineEachFrame());
      chooseTheLanguageLoopScheduler.add(chooseLanguageRoutineEnd(snapshot));
      chooseTheLanguageLoopScheduler.add(languageClickedButtonRoutineBegin(snapshot));
      chooseTheLanguageLoopScheduler.add(languageClickedButtonRoutineEachFrame());
      chooseTheLanguageLoopScheduler.add(languageClickedButtonRoutineEnd(snapshot));
      chooseTheLanguageLoopScheduler.add(chooseTheLanguageLoopEndIteration(chooseTheLanguageLoopScheduler, snapshot));
    });
    
    return Scheduler.Event.NEXT;
  }
}


async function chooseTheLanguageLoopEnd() {
  // terminate loop
  psychoJS.experiment.removeLoop(chooseTheLanguage);
  // update the current loop from the ExperimentHandler
  if (psychoJS.experiment._unfinishedLoops.length>0)
    currentLoop = psychoJS.experiment._unfinishedLoops.at(-1);
  else
    currentLoop = psychoJS.experiment;  // so we use addData from the experiment
  return Scheduler.Event.NEXT;
}


function chooseTheLanguageLoopEndIteration(scheduler, snapshot) {
  // ------Prepare for next entry------
  return async function () {
    if (typeof snapshot !== 'undefined') {
      // ------Check if user ended loop early------
      if (snapshot.finished) {
        // Check for and save orphaned data
        if (psychoJS.experiment.isEntryEmpty()) {
          psychoJS.experiment.nextEntry(snapshot);
        }
        scheduler.stop();
      } else {
        psychoJS.experiment.nextEntry(snapshot);
      }
    return Scheduler.Event.NEXT;
    }
  };
}


var sendingMessage;
function sendingMessageLoopBegin(sendingMessageLoopScheduler, snapshot) {
  return async function() {
    TrialHandler.fromSnapshot(snapshot); // update internal variables (.thisN etc) of the loop
    
    // set up handler to look after randomisation of conditions etc
    sendingMessage = new TrialHandler({
      psychoJS: psychoJS,
      nReps: cantPlay, method: TrialHandler.Method.SEQUENTIAL,
      extraInfo: expInfo, originPath: undefined,
      trialList: undefined,
      seed: undefined, name: 'sendingMessage'
    });
    psychoJS.experiment.addLoop(sendingMessage); // add the loop to the experiment
    currentLoop = sendingMessage;  // we're now the current loop
    
    // Schedule all the trials in the trialList:
    sendingMessage.forEach(function() {
      snapshot = sendingMessage.getSnapshot();
    
      sendingMessageLoopScheduler.add(importConditions(snapshot));
      sendingMessageLoopScheduler.add(timingIssueRoutineBegin(snapshot));
      sendingMessageLoopScheduler.add(timingIssueRoutineEachFrame());
      sendingMessageLoopScheduler.add(timingIssueRoutineEnd(snapshot));
      sendingMessageLoopScheduler.add(sendingMessageLoopEndIteration(sendingMessageLoopScheduler, snapshot));
    });
    
    return Scheduler.Event.NEXT;
  }
}


async function sendingMessageLoopEnd() {
  // terminate loop
  psychoJS.experiment.removeLoop(sendingMessage);
  // update the current loop from the ExperimentHandler
  if (psychoJS.experiment._unfinishedLoops.length>0)
    currentLoop = psychoJS.experiment._unfinishedLoops.at(-1);
  else
    currentLoop = psychoJS.experiment;  // so we use addData from the experiment
  return Scheduler.Event.NEXT;
}


function sendingMessageLoopEndIteration(scheduler, snapshot) {
  // ------Prepare for next entry------
  return async function () {
    if (typeof snapshot !== 'undefined') {
      // ------Check if user ended loop early------
      if (snapshot.finished) {
        // Check for and save orphaned data
        if (psychoJS.experiment.isEntryEmpty()) {
          psychoJS.experiment.nextEntry(snapshot);
        }
        scheduler.stop();
      }
    return Scheduler.Event.NEXT;
    }
  };
}


var instructionReadLoop;
function instructionReadLoopLoopBegin(instructionReadLoopLoopScheduler, snapshot) {
  return async function() {
    TrialHandler.fromSnapshot(snapshot); // update internal variables (.thisN etc) of the loop
    
    // set up handler to look after randomisation of conditions etc
    instructionReadLoop = new TrialHandler({
      psychoJS: psychoJS,
      nReps: 1, method: TrialHandler.Method.SEQUENTIAL,
      extraInfo: expInfo, originPath: undefined,
      trialList: 'stimuli/instructions.xlsx',
      seed: undefined, name: 'instructionReadLoop'
    });
    psychoJS.experiment.addLoop(instructionReadLoop); // add the loop to the experiment
    currentLoop = instructionReadLoop;  // we're now the current loop
    
    // Schedule all the trials in the trialList:
    instructionReadLoop.forEach(function() {
      snapshot = instructionReadLoop.getSnapshot();
    
      instructionReadLoopLoopScheduler.add(importConditions(snapshot));
      instructionReadLoopLoopScheduler.add(load_instructionsRoutineBegin(snapshot));
      instructionReadLoopLoopScheduler.add(load_instructionsRoutineEachFrame());
      instructionReadLoopLoopScheduler.add(load_instructionsRoutineEnd(snapshot));
      instructionReadLoopLoopScheduler.add(instructionReadLoopLoopEndIteration(instructionReadLoopLoopScheduler, snapshot));
    });
    
    return Scheduler.Event.NEXT;
  }
}


async function instructionReadLoopLoopEnd() {
  // terminate loop
  psychoJS.experiment.removeLoop(instructionReadLoop);
  // update the current loop from the ExperimentHandler
  if (psychoJS.experiment._unfinishedLoops.length>0)
    currentLoop = psychoJS.experiment._unfinishedLoops.at(-1);
  else
    currentLoop = psychoJS.experiment;  // so we use addData from the experiment
  return Scheduler.Event.NEXT;
}


function instructionReadLoopLoopEndIteration(scheduler, snapshot) {
  // ------Prepare for next entry------
  return async function () {
    if (typeof snapshot !== 'undefined') {
      // ------Check if user ended loop early------
      if (snapshot.finished) {
        // Check for and save orphaned data
        if (psychoJS.experiment.isEntryEmpty()) {
          psychoJS.experiment.nextEntry(snapshot);
        }
        scheduler.stop();
      } else {
        psychoJS.experiment.nextEntry(snapshot);
      }
    return Scheduler.Event.NEXT;
    }
  };
}


var questionloop;
function questionloopLoopBegin(questionloopLoopScheduler, snapshot) {
  return async function() {
    TrialHandler.fromSnapshot(snapshot); // update internal variables (.thisN etc) of the loop
    
    // set up handler to look after randomisation of conditions etc
    questionloop = new TrialHandler({
      psychoJS: psychoJS,
      nReps: 1, method: TrialHandler.Method.SEQUENTIAL,
      extraInfo: expInfo, originPath: undefined,
      trialList: 'stimuli/VAS_items_BON009.xlsx',
      seed: undefined, name: 'questionloop'
    });
    psychoJS.experiment.addLoop(questionloop); // add the loop to the experiment
    currentLoop = questionloop;  // we're now the current loop
    
    // Schedule all the trials in the trialList:
    questionloop.forEach(function() {
      snapshot = questionloop.getSnapshot();
    
      questionloopLoopScheduler.add(importConditions(snapshot));
      questionloopLoopScheduler.add(emaControllerRoutineBegin(snapshot));
      questionloopLoopScheduler.add(emaControllerRoutineEachFrame());
      questionloopLoopScheduler.add(emaControllerRoutineEnd(snapshot));
      const emaType1conditionLoopLoopScheduler = new Scheduler(psychoJS);
      questionloopLoopScheduler.add(emaType1conditionLoopLoopBegin(emaType1conditionLoopLoopScheduler, snapshot));
      questionloopLoopScheduler.add(emaType1conditionLoopLoopScheduler);
      questionloopLoopScheduler.add(emaType1conditionLoopLoopEnd);
      const emaType2conditionLoopLoopScheduler = new Scheduler(psychoJS);
      questionloopLoopScheduler.add(emaType2conditionLoopLoopBegin(emaType2conditionLoopLoopScheduler, snapshot));
      questionloopLoopScheduler.add(emaType2conditionLoopLoopScheduler);
      questionloopLoopScheduler.add(emaType2conditionLoopLoopEnd);
      const emaType3conditionLoopLoopScheduler = new Scheduler(psychoJS);
      questionloopLoopScheduler.add(emaType3conditionLoopLoopBegin(emaType3conditionLoopLoopScheduler, snapshot));
      questionloopLoopScheduler.add(emaType3conditionLoopLoopScheduler);
      questionloopLoopScheduler.add(emaType3conditionLoopLoopEnd);
      const emaType4conditionLoopLoopScheduler = new Scheduler(psychoJS);
      questionloopLoopScheduler.add(emaType4conditionLoopLoopBegin(emaType4conditionLoopLoopScheduler, snapshot));
      questionloopLoopScheduler.add(emaType4conditionLoopLoopScheduler);
      questionloopLoopScheduler.add(emaType4conditionLoopLoopEnd);
      questionloopLoopScheduler.add(emaSkipperRoutineBegin(snapshot));
      questionloopLoopScheduler.add(emaSkipperRoutineEachFrame());
      questionloopLoopScheduler.add(emaSkipperRoutineEnd(snapshot));
      questionloopLoopScheduler.add(questionloopLoopEndIteration(questionloopLoopScheduler, snapshot));
    });
    
    return Scheduler.Event.NEXT;
  }
}


var emaType1conditionLoop;
function emaType1conditionLoopLoopBegin(emaType1conditionLoopLoopScheduler, snapshot) {
  return async function() {
    TrialHandler.fromSnapshot(snapshot); // update internal variables (.thisN etc) of the loop
    
    // set up handler to look after randomisation of conditions etc
    emaType1conditionLoop = new TrialHandler({
      psychoJS: psychoJS,
      nReps: emaType == 1, method: TrialHandler.Method.SEQUENTIAL,
      extraInfo: expInfo, originPath: undefined,
      trialList: undefined,
      seed: undefined, name: 'emaType1conditionLoop'
    });
    psychoJS.experiment.addLoop(emaType1conditionLoop); // add the loop to the experiment
    currentLoop = emaType1conditionLoop;  // we're now the current loop
    
    // Schedule all the trials in the trialList:
    emaType1conditionLoop.forEach(function() {
      snapshot = emaType1conditionLoop.getSnapshot();
    
      emaType1conditionLoopLoopScheduler.add(importConditions(snapshot));
      emaType1conditionLoopLoopScheduler.add(emaType1RoutineBegin(snapshot));
      emaType1conditionLoopLoopScheduler.add(emaType1RoutineEachFrame());
      emaType1conditionLoopLoopScheduler.add(emaType1RoutineEnd(snapshot));
      emaType1conditionLoopLoopScheduler.add(emaType1conditionLoopLoopEndIteration(emaType1conditionLoopLoopScheduler, snapshot));
    });
    
    return Scheduler.Event.NEXT;
  }
}


async function emaType1conditionLoopLoopEnd() {
  // terminate loop
  psychoJS.experiment.removeLoop(emaType1conditionLoop);
  // update the current loop from the ExperimentHandler
  if (psychoJS.experiment._unfinishedLoops.length>0)
    currentLoop = psychoJS.experiment._unfinishedLoops.at(-1);
  else
    currentLoop = psychoJS.experiment;  // so we use addData from the experiment
  return Scheduler.Event.NEXT;
}


function emaType1conditionLoopLoopEndIteration(scheduler, snapshot) {
  // ------Prepare for next entry------
  return async function () {
    if (typeof snapshot !== 'undefined') {
      // ------Check if user ended loop early------
      if (snapshot.finished) {
        // Check for and save orphaned data
        if (psychoJS.experiment.isEntryEmpty()) {
          psychoJS.experiment.nextEntry(snapshot);
        }
        scheduler.stop();
      } else {
        psychoJS.experiment.nextEntry(snapshot);
      }
    return Scheduler.Event.NEXT;
    }
  };
}


var emaType2conditionLoop;
function emaType2conditionLoopLoopBegin(emaType2conditionLoopLoopScheduler, snapshot) {
  return async function() {
    TrialHandler.fromSnapshot(snapshot); // update internal variables (.thisN etc) of the loop
    
    // set up handler to look after randomisation of conditions etc
    emaType2conditionLoop = new TrialHandler({
      psychoJS: psychoJS,
      nReps: emaType == 2, method: TrialHandler.Method.SEQUENTIAL,
      extraInfo: expInfo, originPath: undefined,
      trialList: undefined,
      seed: undefined, name: 'emaType2conditionLoop'
    });
    psychoJS.experiment.addLoop(emaType2conditionLoop); // add the loop to the experiment
    currentLoop = emaType2conditionLoop;  // we're now the current loop
    
    // Schedule all the trials in the trialList:
    emaType2conditionLoop.forEach(function() {
      snapshot = emaType2conditionLoop.getSnapshot();
    
      emaType2conditionLoopLoopScheduler.add(importConditions(snapshot));
      emaType2conditionLoopLoopScheduler.add(emaType2RoutineBegin(snapshot));
      emaType2conditionLoopLoopScheduler.add(emaType2RoutineEachFrame());
      emaType2conditionLoopLoopScheduler.add(emaType2RoutineEnd(snapshot));
      emaType2conditionLoopLoopScheduler.add(emaType2conditionLoopLoopEndIteration(emaType2conditionLoopLoopScheduler, snapshot));
    });
    
    return Scheduler.Event.NEXT;
  }
}


async function emaType2conditionLoopLoopEnd() {
  // terminate loop
  psychoJS.experiment.removeLoop(emaType2conditionLoop);
  // update the current loop from the ExperimentHandler
  if (psychoJS.experiment._unfinishedLoops.length>0)
    currentLoop = psychoJS.experiment._unfinishedLoops.at(-1);
  else
    currentLoop = psychoJS.experiment;  // so we use addData from the experiment
  return Scheduler.Event.NEXT;
}


function emaType2conditionLoopLoopEndIteration(scheduler, snapshot) {
  // ------Prepare for next entry------
  return async function () {
    if (typeof snapshot !== 'undefined') {
      // ------Check if user ended loop early------
      if (snapshot.finished) {
        // Check for and save orphaned data
        if (psychoJS.experiment.isEntryEmpty()) {
          psychoJS.experiment.nextEntry(snapshot);
        }
        scheduler.stop();
      } else {
        psychoJS.experiment.nextEntry(snapshot);
      }
    return Scheduler.Event.NEXT;
    }
  };
}


var emaType3conditionLoop;
function emaType3conditionLoopLoopBegin(emaType3conditionLoopLoopScheduler, snapshot) {
  return async function() {
    TrialHandler.fromSnapshot(snapshot); // update internal variables (.thisN etc) of the loop
    
    // set up handler to look after randomisation of conditions etc
    emaType3conditionLoop = new TrialHandler({
      psychoJS: psychoJS,
      nReps: emaType == 3, method: TrialHandler.Method.SEQUENTIAL,
      extraInfo: expInfo, originPath: undefined,
      trialList: undefined,
      seed: undefined, name: 'emaType3conditionLoop'
    });
    psychoJS.experiment.addLoop(emaType3conditionLoop); // add the loop to the experiment
    currentLoop = emaType3conditionLoop;  // we're now the current loop
    
    // Schedule all the trials in the trialList:
    emaType3conditionLoop.forEach(function() {
      snapshot = emaType3conditionLoop.getSnapshot();
    
      emaType3conditionLoopLoopScheduler.add(importConditions(snapshot));
      emaType3conditionLoopLoopScheduler.add(emaType3RoutineBegin(snapshot));
      emaType3conditionLoopLoopScheduler.add(emaType3RoutineEachFrame());
      emaType3conditionLoopLoopScheduler.add(emaType3RoutineEnd(snapshot));
      emaType3conditionLoopLoopScheduler.add(emaType3conditionLoopLoopEndIteration(emaType3conditionLoopLoopScheduler, snapshot));
    });
    
    return Scheduler.Event.NEXT;
  }
}


async function emaType3conditionLoopLoopEnd() {
  // terminate loop
  psychoJS.experiment.removeLoop(emaType3conditionLoop);
  // update the current loop from the ExperimentHandler
  if (psychoJS.experiment._unfinishedLoops.length>0)
    currentLoop = psychoJS.experiment._unfinishedLoops.at(-1);
  else
    currentLoop = psychoJS.experiment;  // so we use addData from the experiment
  return Scheduler.Event.NEXT;
}


function emaType3conditionLoopLoopEndIteration(scheduler, snapshot) {
  // ------Prepare for next entry------
  return async function () {
    if (typeof snapshot !== 'undefined') {
      // ------Check if user ended loop early------
      if (snapshot.finished) {
        // Check for and save orphaned data
        if (psychoJS.experiment.isEntryEmpty()) {
          psychoJS.experiment.nextEntry(snapshot);
        }
        scheduler.stop();
      } else {
        psychoJS.experiment.nextEntry(snapshot);
      }
    return Scheduler.Event.NEXT;
    }
  };
}


var emaType4conditionLoop;
function emaType4conditionLoopLoopBegin(emaType4conditionLoopLoopScheduler, snapshot) {
  return async function() {
    TrialHandler.fromSnapshot(snapshot); // update internal variables (.thisN etc) of the loop
    
    // set up handler to look after randomisation of conditions etc
    emaType4conditionLoop = new TrialHandler({
      psychoJS: psychoJS,
      nReps: emaType == 4, method: TrialHandler.Method.SEQUENTIAL,
      extraInfo: expInfo, originPath: undefined,
      trialList: undefined,
      seed: undefined, name: 'emaType4conditionLoop'
    });
    psychoJS.experiment.addLoop(emaType4conditionLoop); // add the loop to the experiment
    currentLoop = emaType4conditionLoop;  // we're now the current loop
    
    // Schedule all the trials in the trialList:
    emaType4conditionLoop.forEach(function() {
      snapshot = emaType4conditionLoop.getSnapshot();
    
      emaType4conditionLoopLoopScheduler.add(importConditions(snapshot));
      emaType4conditionLoopLoopScheduler.add(emaType4RoutineBegin(snapshot));
      emaType4conditionLoopLoopScheduler.add(emaType4RoutineEachFrame());
      emaType4conditionLoopLoopScheduler.add(emaType4RoutineEnd(snapshot));
      emaType4conditionLoopLoopScheduler.add(emaType4conditionLoopLoopEndIteration(emaType4conditionLoopLoopScheduler, snapshot));
    });
    
    return Scheduler.Event.NEXT;
  }
}


async function emaType4conditionLoopLoopEnd() {
  // terminate loop
  psychoJS.experiment.removeLoop(emaType4conditionLoop);
  // update the current loop from the ExperimentHandler
  if (psychoJS.experiment._unfinishedLoops.length>0)
    currentLoop = psychoJS.experiment._unfinishedLoops.at(-1);
  else
    currentLoop = psychoJS.experiment;  // so we use addData from the experiment
  return Scheduler.Event.NEXT;
}


function emaType4conditionLoopLoopEndIteration(scheduler, snapshot) {
  // ------Prepare for next entry------
  return async function () {
    if (typeof snapshot !== 'undefined') {
      // ------Check if user ended loop early------
      if (snapshot.finished) {
        // Check for and save orphaned data
        if (psychoJS.experiment.isEntryEmpty()) {
          psychoJS.experiment.nextEntry(snapshot);
        }
        scheduler.stop();
      } else {
        psychoJS.experiment.nextEntry(snapshot);
      }
    return Scheduler.Event.NEXT;
    }
  };
}


async function questionloopLoopEnd() {
  // terminate loop
  psychoJS.experiment.removeLoop(questionloop);
  // update the current loop from the ExperimentHandler
  if (psychoJS.experiment._unfinishedLoops.length>0)
    currentLoop = psychoJS.experiment._unfinishedLoops.at(-1);
  else
    currentLoop = psychoJS.experiment;  // so we use addData from the experiment
  return Scheduler.Event.NEXT;
}


function questionloopLoopEndIteration(scheduler, snapshot) {
  // ------Prepare for next entry------
  return async function () {
    if (typeof snapshot !== 'undefined') {
      // ------Check if user ended loop early------
      if (snapshot.finished) {
        // Check for and save orphaned data
        if (psychoJS.experiment.isEntryEmpty()) {
          psychoJS.experiment.nextEntry(snapshot);
        }
        scheduler.stop();
      } else {
        psychoJS.experiment.nextEntry(snapshot);
      }
    return Scheduler.Event.NEXT;
    }
  };
}


var gameplay;
function gameplayLoopBegin(gameplayLoopScheduler, snapshot) {
  return async function() {
    TrialHandler.fromSnapshot(snapshot); // update internal variables (.thisN etc) of the loop
    
    // set up handler to look after randomisation of conditions etc
    gameplay = new TrialHandler({
      psychoJS: psychoJS,
      nReps: canPlay, method: TrialHandler.Method.SEQUENTIAL,
      extraInfo: expInfo, originPath: undefined,
      trialList: undefined,
      seed: undefined, name: 'gameplay'
    });
    psychoJS.experiment.addLoop(gameplay); // add the loop to the experiment
    currentLoop = gameplay;  // we're now the current loop
    
    // Schedule all the trials in the trialList:
    gameplay.forEach(function() {
      snapshot = gameplay.getSnapshot();
    
      gameplayLoopScheduler.add(importConditions(snapshot));
      const allSetupsLoopScheduler = new Scheduler(psychoJS);
      gameplayLoopScheduler.add(allSetupsLoopBegin(allSetupsLoopScheduler, snapshot));
      gameplayLoopScheduler.add(allSetupsLoopScheduler);
      gameplayLoopScheduler.add(allSetupsLoopEnd);
      gameplayLoopScheduler.add(generalLoaderRoutineBegin(snapshot));
      gameplayLoopScheduler.add(generalLoaderRoutineEachFrame());
      gameplayLoopScheduler.add(generalLoaderRoutineEnd(snapshot));
      const syringes_nLoopScheduler = new Scheduler(psychoJS);
      gameplayLoopScheduler.add(syringes_nLoopBegin(syringes_nLoopScheduler, snapshot));
      gameplayLoopScheduler.add(syringes_nLoopScheduler);
      gameplayLoopScheduler.add(syringes_nLoopEnd);
      gameplayLoopScheduler.add(syringeLoaderRoutineBegin(snapshot));
      gameplayLoopScheduler.add(syringeLoaderRoutineEachFrame());
      gameplayLoopScheduler.add(syringeLoaderRoutineEnd(snapshot));
      const firstTimeLoopScheduler = new Scheduler(psychoJS);
      gameplayLoopScheduler.add(firstTimeLoopBegin(firstTimeLoopScheduler, snapshot));
      gameplayLoopScheduler.add(firstTimeLoopScheduler);
      gameplayLoopScheduler.add(firstTimeLoopEnd);
      const space_instructionLoopScheduler = new Scheduler(psychoJS);
      gameplayLoopScheduler.add(space_instructionLoopBegin(space_instructionLoopScheduler, snapshot));
      gameplayLoopScheduler.add(space_instructionLoopScheduler);
      gameplayLoopScheduler.add(space_instructionLoopEnd);
      const oldPlayerLoopScheduler = new Scheduler(psychoJS);
      gameplayLoopScheduler.add(oldPlayerLoopBegin(oldPlayerLoopScheduler, snapshot));
      gameplayLoopScheduler.add(oldPlayerLoopScheduler);
      gameplayLoopScheduler.add(oldPlayerLoopEnd);
      gameplayLoopScheduler.add(beginningScreenRoutineBegin(snapshot));
      gameplayLoopScheduler.add(beginningScreenRoutineEachFrame());
      gameplayLoopScheduler.add(beginningScreenRoutineEnd(snapshot));
      gameplayLoopScheduler.add(SetupTheSceneRoutineBegin(snapshot));
      gameplayLoopScheduler.add(SetupTheSceneRoutineEachFrame());
      gameplayLoopScheduler.add(SetupTheSceneRoutineEnd(snapshot));
      const LabTrialsLoopScheduler = new Scheduler(psychoJS);
      gameplayLoopScheduler.add(LabTrialsLoopBegin(LabTrialsLoopScheduler, snapshot));
      gameplayLoopScheduler.add(LabTrialsLoopScheduler);
      gameplayLoopScheduler.add(LabTrialsLoopEnd);
      gameplayLoopScheduler.add(endingScreenRoutineBegin(snapshot));
      gameplayLoopScheduler.add(endingScreenRoutineEachFrame());
      gameplayLoopScheduler.add(endingScreenRoutineEnd(snapshot));
      gameplayLoopScheduler.add(deleteTheSceneRoutineBegin(snapshot));
      gameplayLoopScheduler.add(deleteTheSceneRoutineEachFrame());
      gameplayLoopScheduler.add(deleteTheSceneRoutineEnd(snapshot));
      gameplayLoopScheduler.add(gameplayLoopEndIteration(gameplayLoopScheduler, snapshot));
    });
    
    return Scheduler.Event.NEXT;
  }
}


var allSetups;
function allSetupsLoopBegin(allSetupsLoopScheduler, snapshot) {
  return async function() {
    TrialHandler.fromSnapshot(snapshot); // update internal variables (.thisN etc) of the loop
    
    // set up handler to look after randomisation of conditions etc
    allSetups = new TrialHandler({
      psychoJS: psychoJS,
      nReps: 1, method: TrialHandler.Method.SEQUENTIAL,
      extraInfo: expInfo, originPath: undefined,
      trialList: 'resources/variable_sheets/general_setup_sheetPathogen_Test.xlsx',
      seed: undefined, name: 'allSetups'
    });
    psychoJS.experiment.addLoop(allSetups); // add the loop to the experiment
    currentLoop = allSetups;  // we're now the current loop
    
    // Schedule all the trials in the trialList:
    allSetups.forEach(function() {
      snapshot = allSetups.getSnapshot();
    
      allSetupsLoopScheduler.add(importConditions(snapshot));
      allSetupsLoopScheduler.add(generalLoaderLoopRoutineBegin(snapshot));
      allSetupsLoopScheduler.add(generalLoaderLoopRoutineEachFrame());
      allSetupsLoopScheduler.add(generalLoaderLoopRoutineEnd(snapshot));
      allSetupsLoopScheduler.add(allSetupsLoopEndIteration(allSetupsLoopScheduler, snapshot));
    });
    
    return Scheduler.Event.NEXT;
  }
}


async function allSetupsLoopEnd() {
  // terminate loop
  psychoJS.experiment.removeLoop(allSetups);
  // update the current loop from the ExperimentHandler
  if (psychoJS.experiment._unfinishedLoops.length>0)
    currentLoop = psychoJS.experiment._unfinishedLoops.at(-1);
  else
    currentLoop = psychoJS.experiment;  // so we use addData from the experiment
  return Scheduler.Event.NEXT;
}


function allSetupsLoopEndIteration(scheduler, snapshot) {
  // ------Prepare for next entry------
  return async function () {
    if (typeof snapshot !== 'undefined') {
      // ------Check if user ended loop early------
      if (snapshot.finished) {
        // Check for and save orphaned data
        if (psychoJS.experiment.isEntryEmpty()) {
          psychoJS.experiment.nextEntry(snapshot);
        }
        scheduler.stop();
      }
    return Scheduler.Event.NEXT;
    }
  };
}


var syringes_n;
function syringes_nLoopBegin(syringes_nLoopScheduler, snapshot) {
  return async function() {
    TrialHandler.fromSnapshot(snapshot); // update internal variables (.thisN etc) of the loop
    
    // set up handler to look after randomisation of conditions etc
    syringes_n = new TrialHandler({
      psychoJS: psychoJS,
      nReps: 1, method: TrialHandler.Method.SEQUENTIAL,
      extraInfo: expInfo, originPath: undefined,
      trialList: currentSyringeTypeSheetPath,
      seed: undefined, name: 'syringes_n'
    });
    psychoJS.experiment.addLoop(syringes_n); // add the loop to the experiment
    currentLoop = syringes_n;  // we're now the current loop
    
    // Schedule all the trials in the trialList:
    syringes_n.forEach(function() {
      snapshot = syringes_n.getSnapshot();
    
      syringes_nLoopScheduler.add(importConditions(snapshot));
      syringes_nLoopScheduler.add(syringeLoaderLoopRoutineBegin(snapshot));
      syringes_nLoopScheduler.add(syringeLoaderLoopRoutineEachFrame());
      syringes_nLoopScheduler.add(syringeLoaderLoopRoutineEnd(snapshot));
      syringes_nLoopScheduler.add(syringes_nLoopEndIteration(syringes_nLoopScheduler, snapshot));
    });
    
    return Scheduler.Event.NEXT;
  }
}


async function syringes_nLoopEnd() {
  // terminate loop
  psychoJS.experiment.removeLoop(syringes_n);
  // update the current loop from the ExperimentHandler
  if (psychoJS.experiment._unfinishedLoops.length>0)
    currentLoop = psychoJS.experiment._unfinishedLoops.at(-1);
  else
    currentLoop = psychoJS.experiment;  // so we use addData from the experiment
  return Scheduler.Event.NEXT;
}


function syringes_nLoopEndIteration(scheduler, snapshot) {
  // ------Prepare for next entry------
  return async function () {
    if (typeof snapshot !== 'undefined') {
      // ------Check if user ended loop early------
      if (snapshot.finished) {
        // Check for and save orphaned data
        if (psychoJS.experiment.isEntryEmpty()) {
          psychoJS.experiment.nextEntry(snapshot);
        }
        scheduler.stop();
      }
    return Scheduler.Event.NEXT;
    }
  };
}


var firstTime;
function firstTimeLoopBegin(firstTimeLoopScheduler, snapshot) {
  return async function() {
    TrialHandler.fromSnapshot(snapshot); // update internal variables (.thisN etc) of the loop
    
    // set up handler to look after randomisation of conditions etc
    firstTime = new TrialHandler({
      psychoJS: psychoJS,
      nReps: session_n == 1, method: TrialHandler.Method.RANDOM,
      extraInfo: expInfo, originPath: undefined,
      trialList: undefined,
      seed: undefined, name: 'firstTime'
    });
    psychoJS.experiment.addLoop(firstTime); // add the loop to the experiment
    currentLoop = firstTime;  // we're now the current loop
    
    // Schedule all the trials in the trialList:
    firstTime.forEach(function() {
      snapshot = firstTime.getSnapshot();
    
      firstTimeLoopScheduler.add(importConditions(snapshot));
      firstTimeLoopScheduler.add(Rules1RoutineBegin(snapshot));
      firstTimeLoopScheduler.add(Rules1RoutineEachFrame());
      firstTimeLoopScheduler.add(Rules1RoutineEnd(snapshot));
      firstTimeLoopScheduler.add(Rules2RoutineBegin(snapshot));
      firstTimeLoopScheduler.add(Rules2RoutineEachFrame());
      firstTimeLoopScheduler.add(Rules2RoutineEnd(snapshot));
      firstTimeLoopScheduler.add(Rules3RoutineBegin(snapshot));
      firstTimeLoopScheduler.add(Rules3RoutineEachFrame());
      firstTimeLoopScheduler.add(Rules3RoutineEnd(snapshot));
      firstTimeLoopScheduler.add(Rules4RoutineBegin(snapshot));
      firstTimeLoopScheduler.add(Rules4RoutineEachFrame());
      firstTimeLoopScheduler.add(Rules4RoutineEnd(snapshot));
      firstTimeLoopScheduler.add(Rules5RoutineBegin(snapshot));
      firstTimeLoopScheduler.add(Rules5RoutineEachFrame());
      firstTimeLoopScheduler.add(Rules5RoutineEnd(snapshot));
      firstTimeLoopScheduler.add(Rules6RoutineBegin(snapshot));
      firstTimeLoopScheduler.add(Rules6RoutineEachFrame());
      firstTimeLoopScheduler.add(Rules6RoutineEnd(snapshot));
      firstTimeLoopScheduler.add(Rules7RoutineBegin(snapshot));
      firstTimeLoopScheduler.add(Rules7RoutineEachFrame());
      firstTimeLoopScheduler.add(Rules7RoutineEnd(snapshot));
      firstTimeLoopScheduler.add(Rules8RoutineBegin(snapshot));
      firstTimeLoopScheduler.add(Rules8RoutineEachFrame());
      firstTimeLoopScheduler.add(Rules8RoutineEnd(snapshot));
      firstTimeLoopScheduler.add(Rules9RoutineBegin(snapshot));
      firstTimeLoopScheduler.add(Rules9RoutineEachFrame());
      firstTimeLoopScheduler.add(Rules9RoutineEnd(snapshot));
      firstTimeLoopScheduler.add(Rules10RoutineBegin(snapshot));
      firstTimeLoopScheduler.add(Rules10RoutineEachFrame());
      firstTimeLoopScheduler.add(Rules10RoutineEnd(snapshot));
      firstTimeLoopScheduler.add(Rules11RoutineBegin(snapshot));
      firstTimeLoopScheduler.add(Rules11RoutineEachFrame());
      firstTimeLoopScheduler.add(Rules11RoutineEnd(snapshot));
      firstTimeLoopScheduler.add(firstTimeLoopEndIteration(firstTimeLoopScheduler, snapshot));
    });
    
    return Scheduler.Event.NEXT;
  }
}


async function firstTimeLoopEnd() {
  // terminate loop
  psychoJS.experiment.removeLoop(firstTime);
  // update the current loop from the ExperimentHandler
  if (psychoJS.experiment._unfinishedLoops.length>0)
    currentLoop = psychoJS.experiment._unfinishedLoops.at(-1);
  else
    currentLoop = psychoJS.experiment;  // so we use addData from the experiment
  return Scheduler.Event.NEXT;
}


function firstTimeLoopEndIteration(scheduler, snapshot) {
  // ------Prepare for next entry------
  return async function () {
    if (typeof snapshot !== 'undefined') {
      // ------Check if user ended loop early------
      if (snapshot.finished) {
        // Check for and save orphaned data
        if (psychoJS.experiment.isEntryEmpty()) {
          psychoJS.experiment.nextEntry(snapshot);
        }
        scheduler.stop();
      }
    return Scheduler.Event.NEXT;
    }
  };
}


var space_instruction;
function space_instructionLoopBegin(space_instructionLoopScheduler, snapshot) {
  return async function() {
    TrialHandler.fromSnapshot(snapshot); // update internal variables (.thisN etc) of the loop
    
    // set up handler to look after randomisation of conditions etc
    space_instruction = new TrialHandler({
      psychoJS: psychoJS,
      nReps: session_n == 31, method: TrialHandler.Method.RANDOM,
      extraInfo: expInfo, originPath: undefined,
      trialList: undefined,
      seed: undefined, name: 'space_instruction'
    });
    psychoJS.experiment.addLoop(space_instruction); // add the loop to the experiment
    currentLoop = space_instruction;  // we're now the current loop
    
    // Schedule all the trials in the trialList:
    space_instruction.forEach(function() {
      snapshot = space_instruction.getSnapshot();
    
      space_instructionLoopScheduler.add(importConditions(snapshot));
      space_instructionLoopScheduler.add(Rules1_spaceRoutineBegin(snapshot));
      space_instructionLoopScheduler.add(Rules1_spaceRoutineEachFrame());
      space_instructionLoopScheduler.add(Rules1_spaceRoutineEnd(snapshot));
      space_instructionLoopScheduler.add(Rules2_spaceRoutineBegin(snapshot));
      space_instructionLoopScheduler.add(Rules2_spaceRoutineEachFrame());
      space_instructionLoopScheduler.add(Rules2_spaceRoutineEnd(snapshot));
      space_instructionLoopScheduler.add(Rules3_spaceRoutineBegin(snapshot));
      space_instructionLoopScheduler.add(Rules3_spaceRoutineEachFrame());
      space_instructionLoopScheduler.add(Rules3_spaceRoutineEnd(snapshot));
      space_instructionLoopScheduler.add(Rules4_spaceRoutineBegin(snapshot));
      space_instructionLoopScheduler.add(Rules4_spaceRoutineEachFrame());
      space_instructionLoopScheduler.add(Rules4_spaceRoutineEnd(snapshot));
      space_instructionLoopScheduler.add(space_instructionLoopEndIteration(space_instructionLoopScheduler, snapshot));
    });
    
    return Scheduler.Event.NEXT;
  }
}


async function space_instructionLoopEnd() {
  // terminate loop
  psychoJS.experiment.removeLoop(space_instruction);
  // update the current loop from the ExperimentHandler
  if (psychoJS.experiment._unfinishedLoops.length>0)
    currentLoop = psychoJS.experiment._unfinishedLoops.at(-1);
  else
    currentLoop = psychoJS.experiment;  // so we use addData from the experiment
  return Scheduler.Event.NEXT;
}


function space_instructionLoopEndIteration(scheduler, snapshot) {
  // ------Prepare for next entry------
  return async function () {
    if (typeof snapshot !== 'undefined') {
      // ------Check if user ended loop early------
      if (snapshot.finished) {
        // Check for and save orphaned data
        if (psychoJS.experiment.isEntryEmpty()) {
          psychoJS.experiment.nextEntry(snapshot);
        }
        scheduler.stop();
      }
    return Scheduler.Event.NEXT;
    }
  };
}


var oldPlayer;
function oldPlayerLoopBegin(oldPlayerLoopScheduler, snapshot) {
  return async function() {
    TrialHandler.fromSnapshot(snapshot); // update internal variables (.thisN etc) of the loop
    
    // set up handler to look after randomisation of conditions etc
    oldPlayer = new TrialHandler({
      psychoJS: psychoJS,
      nReps: alreadyPlayed, method: TrialHandler.Method.RANDOM,
      extraInfo: expInfo, originPath: undefined,
      trialList: undefined,
      seed: undefined, name: 'oldPlayer'
    });
    psychoJS.experiment.addLoop(oldPlayer); // add the loop to the experiment
    currentLoop = oldPlayer;  // we're now the current loop
    
    // Schedule all the trials in the trialList:
    oldPlayer.forEach(function() {
      snapshot = oldPlayer.getSnapshot();
    
      oldPlayerLoopScheduler.add(importConditions(snapshot));
      oldPlayerLoopScheduler.add(IntroductionRoutineBegin(snapshot));
      oldPlayerLoopScheduler.add(IntroductionRoutineEachFrame());
      oldPlayerLoopScheduler.add(IntroductionRoutineEnd(snapshot));
      oldPlayerLoopScheduler.add(IntroductionButtonPressedRoutineBegin(snapshot));
      oldPlayerLoopScheduler.add(IntroductionButtonPressedRoutineEachFrame());
      oldPlayerLoopScheduler.add(IntroductionButtonPressedRoutineEnd(snapshot));
      oldPlayerLoopScheduler.add(oldPlayerLoopEndIteration(oldPlayerLoopScheduler, snapshot));
    });
    
    return Scheduler.Event.NEXT;
  }
}


async function oldPlayerLoopEnd() {
  // terminate loop
  psychoJS.experiment.removeLoop(oldPlayer);
  // update the current loop from the ExperimentHandler
  if (psychoJS.experiment._unfinishedLoops.length>0)
    currentLoop = psychoJS.experiment._unfinishedLoops.at(-1);
  else
    currentLoop = psychoJS.experiment;  // so we use addData from the experiment
  return Scheduler.Event.NEXT;
}


function oldPlayerLoopEndIteration(scheduler, snapshot) {
  // ------Prepare for next entry------
  return async function () {
    if (typeof snapshot !== 'undefined') {
      // ------Check if user ended loop early------
      if (snapshot.finished) {
        // Check for and save orphaned data
        if (psychoJS.experiment.isEntryEmpty()) {
          psychoJS.experiment.nextEntry(snapshot);
        }
        scheduler.stop();
      }
    return Scheduler.Event.NEXT;
    }
  };
}


var LabTrials;
function LabTrialsLoopBegin(LabTrialsLoopScheduler, snapshot) {
  return async function() {
    TrialHandler.fromSnapshot(snapshot); // update internal variables (.thisN etc) of the loop
    
    // set up handler to look after randomisation of conditions etc
    LabTrials = new TrialHandler({
      psychoJS: psychoJS,
      nReps: 1, method: TrialHandler.Method.SEQUENTIAL,
      extraInfo: expInfo, originPath: undefined,
      trialList: 'resources/variable_sheets/outputSheet.xlsx',
      seed: undefined, name: 'LabTrials'
    });
    psychoJS.experiment.addLoop(LabTrials); // add the loop to the experiment
    currentLoop = LabTrials;  // we're now the current loop
    
    // Schedule all the trials in the trialList:
    LabTrials.forEach(function() {
      snapshot = LabTrials.getSnapshot();
    
      LabTrialsLoopScheduler.add(importConditions(snapshot));
      LabTrialsLoopScheduler.add(trialSetupRoutineBegin(snapshot));
      LabTrialsLoopScheduler.add(trialSetupRoutineEachFrame());
      LabTrialsLoopScheduler.add(trialSetupRoutineEnd(snapshot));
      LabTrialsLoopScheduler.add(trialFeedbackRoutineBegin(snapshot));
      LabTrialsLoopScheduler.add(trialFeedbackRoutineEachFrame());
      LabTrialsLoopScheduler.add(trialFeedbackRoutineEnd(snapshot));
      LabTrialsLoopScheduler.add(trialOutputRoutineBegin(snapshot));
      LabTrialsLoopScheduler.add(trialOutputRoutineEachFrame());
      LabTrialsLoopScheduler.add(trialOutputRoutineEnd(snapshot));
      LabTrialsLoopScheduler.add(LabTrialsLoopEndIteration(LabTrialsLoopScheduler, snapshot));
    });
    
    return Scheduler.Event.NEXT;
  }
}


async function LabTrialsLoopEnd() {
  // terminate loop
  psychoJS.experiment.removeLoop(LabTrials);
  // update the current loop from the ExperimentHandler
  if (psychoJS.experiment._unfinishedLoops.length>0)
    currentLoop = psychoJS.experiment._unfinishedLoops.at(-1);
  else
    currentLoop = psychoJS.experiment;  // so we use addData from the experiment
  return Scheduler.Event.NEXT;
}


function LabTrialsLoopEndIteration(scheduler, snapshot) {
  // ------Prepare for next entry------
  return async function () {
    if (typeof snapshot !== 'undefined') {
      // ------Check if user ended loop early------
      if (snapshot.finished) {
        // Check for and save orphaned data
        if (psychoJS.experiment.isEntryEmpty()) {
          psychoJS.experiment.nextEntry(snapshot);
        }
        scheduler.stop();
      } else {
        psychoJS.experiment.nextEntry(snapshot);
      }
    return Scheduler.Event.NEXT;
    }
  };
}


async function gameplayLoopEnd() {
  // terminate loop
  psychoJS.experiment.removeLoop(gameplay);
  // update the current loop from the ExperimentHandler
  if (psychoJS.experiment._unfinishedLoops.length>0)
    currentLoop = psychoJS.experiment._unfinishedLoops.at(-1);
  else
    currentLoop = psychoJS.experiment;  // so we use addData from the experiment
  return Scheduler.Event.NEXT;
}


function gameplayLoopEndIteration(scheduler, snapshot) {
  // ------Prepare for next entry------
  return async function () {
    if (typeof snapshot !== 'undefined') {
      // ------Check if user ended loop early------
      if (snapshot.finished) {
        // Check for and save orphaned data
        if (psychoJS.experiment.isEntryEmpty()) {
          psychoJS.experiment.nextEntry(snapshot);
        }
        scheduler.stop();
      }
    return Scheduler.Event.NEXT;
    }
  };
}


var chooseLanguageMaxDurationReached;
var gotValidClick;
var chooseLanguageMaxDuration;
var chooseLanguageComponents;
function chooseLanguageRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'chooseLanguage' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    chooseLanguageClock.reset();
    routineTimer.reset();
    chooseLanguageMaxDurationReached = false;
    // update component parameters for each repeat
    emptyBackground.setImage('resources/alternative_screen2.png');
    // setup some python lists for storing info about the languageChoiceClick
    languageChoiceClick.clicked_name = [];
    gotValidClick = false; // until a click is received
    psychoJS.experiment.addData('chooseLanguage.started', globalClock.getTime());
    chooseLanguageMaxDuration = null
    // keep track of which components have finished
    chooseLanguageComponents = [];
    chooseLanguageComponents.push(emptyBackground);
    chooseLanguageComponents.push(germanFlag);
    chooseLanguageComponents.push(englishFlag);
    chooseLanguageComponents.push(languageText);
    chooseLanguageComponents.push(languageChoiceClick);
    
    chooseLanguageComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


var prevButtonState;
var _mouseButtons;
function chooseLanguageRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'chooseLanguage' ---
    // get current time
    t = chooseLanguageClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *emptyBackground* updates
    if (t >= 0.0 && emptyBackground.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      emptyBackground.tStart = t;  // (not accounting for frame time here)
      emptyBackground.frameNStart = frameN;  // exact frame index
      
      emptyBackground.setAutoDraw(true);
    }
    
    
    // if emptyBackground is active this frame...
    if (emptyBackground.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *germanFlag* updates
    if (t >= 0.0 && germanFlag.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      germanFlag.tStart = t;  // (not accounting for frame time here)
      germanFlag.frameNStart = frameN;  // exact frame index
      
      germanFlag.setAutoDraw(true);
    }
    
    
    // if germanFlag is active this frame...
    if (germanFlag.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *englishFlag* updates
    if (t >= 0.0 && englishFlag.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      englishFlag.tStart = t;  // (not accounting for frame time here)
      englishFlag.frameNStart = frameN;  // exact frame index
      
      englishFlag.setAutoDraw(true);
    }
    
    
    // if englishFlag is active this frame...
    if (englishFlag.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *languageText* updates
    if (t >= 0.0 && languageText.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      languageText.tStart = t;  // (not accounting for frame time here)
      languageText.frameNStart = frameN;  // exact frame index
      
      languageText.setAutoDraw(true);
    }
    
    
    // if languageText is active this frame...
    if (languageText.status === PsychoJS.Status.STARTED) {
    }
    
    // *languageChoiceClick* updates
    if (t >= 0.0 && languageChoiceClick.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      languageChoiceClick.tStart = t;  // (not accounting for frame time here)
      languageChoiceClick.frameNStart = frameN;  // exact frame index
      
      languageChoiceClick.status = PsychoJS.Status.STARTED;
      languageChoiceClick.mouseClock.reset();
      prevButtonState = languageChoiceClick.getPressed();  // if button is down already this ISN'T a new click
    }
    
    // if languageChoiceClick is active this frame...
    if (languageChoiceClick.status === PsychoJS.Status.STARTED) {
      _mouseButtons = languageChoiceClick.getPressed();
      if (!_mouseButtons.every( (e,i,) => (e == prevButtonState[i]) )) { // button state changed?
        prevButtonState = _mouseButtons;
        if (_mouseButtons.reduce( (e, acc) => (e+acc) ) > 0) { // state changed to a new click
          // check if the mouse was inside our 'clickable' objects
          gotValidClick = false;
          languageChoiceClick.clickableObjects = eval([germanFlag, englishFlag])
          ;// make sure the mouse's clickable objects are an array
          if (!Array.isArray(languageChoiceClick.clickableObjects)) {
              languageChoiceClick.clickableObjects = [languageChoiceClick.clickableObjects];
          }
          // iterate through clickable objects and check each
          for (const obj of languageChoiceClick.clickableObjects) {
              if (obj.contains(languageChoiceClick)) {
                  gotValidClick = true;
                  languageChoiceClick.clicked_name.push(obj.name);
              }
          }
          // check if the mouse was inside our 'clickable' objects
          gotValidClick = false;
          languageChoiceClick.clickableObjects = eval([germanFlag, englishFlag])
          ;// make sure the mouse's clickable objects are an array
          if (!Array.isArray(languageChoiceClick.clickableObjects)) {
              languageChoiceClick.clickableObjects = [languageChoiceClick.clickableObjects];
          }
          // iterate through clickable objects and check each
          for (const obj of languageChoiceClick.clickableObjects) {
              if (obj.contains(languageChoiceClick)) {
                  gotValidClick = true;
                  languageChoiceClick.clicked_name.push(obj.name);
              }
          }
          if (gotValidClick === true) { // end routine on response
            continueRoutine = false;
          }
        }
      }
    }
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    chooseLanguageComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function chooseLanguageRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'chooseLanguage' ---
    chooseLanguageComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('chooseLanguage.stopped', globalClock.getTime());
    // store data for psychoJS.experiment (ExperimentHandler)
    // the Routine "chooseLanguage" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var languageClickedButtonMaxDurationReached;
var flagCircleSizeLeft;
var flagCircleSizeRight;
var languageClickedButtonMaxDuration;
var languageClickedButtonComponents;
function languageClickedButtonRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'languageClickedButton' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    languageClickedButtonClock.reset(routineTimer.getTime());
    routineTimer.add(0.120000);
    languageClickedButtonMaxDurationReached = false;
    // update component parameters for each repeat
    //Assignment of language preference
    // ----------------------------------------------------------------------------------------------------------
    
    if ((languageChoiceClick.clicked_name.slice((- 1))[0] === "germanFlag")) { //if player chose German
        languageChoice = "de"; //set to "de" = Deutsch
        flagCircleSizeLeft = (0.32, 0.32);
        flagCircleSizeRight = (0, 0);
        
        } else {
        languageChoice = "en"; //set to "en" = English
        flagCircleSizeRight = (0.32, 0.32);
        flagCircleSizeLeft = (0, 0);
    
    }
    
    emptyBackground_2.setImage('resources/alternative_screen2.png');
    circleFlag.setPos([(- 0.4), (- 0.15)]);
    circleFlag.setSize(flagCircleSizeLeft);
    circleFlag_2.setPos([0.4, (- 0.15)]);
    circleFlag_2.setSize(flagCircleSizeRight);
    psychoJS.experiment.addData('languageClickedButton.started', globalClock.getTime());
    languageClickedButtonMaxDuration = null
    // keep track of which components have finished
    languageClickedButtonComponents = [];
    languageClickedButtonComponents.push(emptyBackground_2);
    languageClickedButtonComponents.push(circleFlag);
    languageClickedButtonComponents.push(circleFlag_2);
    languageClickedButtonComponents.push(germanFlag_2);
    languageClickedButtonComponents.push(englishFlag_2);
    languageClickedButtonComponents.push(languageText_2);
    
    languageClickedButtonComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


var frameRemains;
function languageClickedButtonRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'languageClickedButton' ---
    // get current time
    t = languageClickedButtonClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *emptyBackground_2* updates
    if (t >= 0.0 && emptyBackground_2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      emptyBackground_2.tStart = t;  // (not accounting for frame time here)
      emptyBackground_2.frameNStart = frameN;  // exact frame index
      
      emptyBackground_2.setAutoDraw(true);
    }
    
    
    // if emptyBackground_2 is active this frame...
    if (emptyBackground_2.status === PsychoJS.Status.STARTED) {
    }
    
    frameRemains = 0.12 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if ((emptyBackground_2.status === PsychoJS.Status.STARTED || emptyBackground_2.status === PsychoJS.Status.FINISHED) && t >= frameRemains) {
      // keep track of stop time/frame for later
      emptyBackground_2.tStop = t;  // not accounting for scr refresh
      emptyBackground_2.frameNStop = frameN;  // exact frame index
      // update status
      emptyBackground_2.status = PsychoJS.Status.FINISHED;
      emptyBackground_2.setAutoDraw(false);
    }
    
    
    // *circleFlag* updates
    if (t >= 0.0 && circleFlag.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      circleFlag.tStart = t;  // (not accounting for frame time here)
      circleFlag.frameNStart = frameN;  // exact frame index
      
      circleFlag.setAutoDraw(true);
    }
    
    
    // if circleFlag is active this frame...
    if (circleFlag.status === PsychoJS.Status.STARTED) {
    }
    
    frameRemains = 0.12 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if ((circleFlag.status === PsychoJS.Status.STARTED || circleFlag.status === PsychoJS.Status.FINISHED) && t >= frameRemains) {
      // keep track of stop time/frame for later
      circleFlag.tStop = t;  // not accounting for scr refresh
      circleFlag.frameNStop = frameN;  // exact frame index
      // update status
      circleFlag.status = PsychoJS.Status.FINISHED;
      circleFlag.setAutoDraw(false);
    }
    
    
    // *circleFlag_2* updates
    if (t >= 0.0 && circleFlag_2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      circleFlag_2.tStart = t;  // (not accounting for frame time here)
      circleFlag_2.frameNStart = frameN;  // exact frame index
      
      circleFlag_2.setAutoDraw(true);
    }
    
    
    // if circleFlag_2 is active this frame...
    if (circleFlag_2.status === PsychoJS.Status.STARTED) {
    }
    
    frameRemains = 0.12 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if ((circleFlag_2.status === PsychoJS.Status.STARTED || circleFlag_2.status === PsychoJS.Status.FINISHED) && t >= frameRemains) {
      // keep track of stop time/frame for later
      circleFlag_2.tStop = t;  // not accounting for scr refresh
      circleFlag_2.frameNStop = frameN;  // exact frame index
      // update status
      circleFlag_2.status = PsychoJS.Status.FINISHED;
      circleFlag_2.setAutoDraw(false);
    }
    
    
    // *germanFlag_2* updates
    if (t >= 0.0 && germanFlag_2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      germanFlag_2.tStart = t;  // (not accounting for frame time here)
      germanFlag_2.frameNStart = frameN;  // exact frame index
      
      germanFlag_2.setAutoDraw(true);
    }
    
    
    // if germanFlag_2 is active this frame...
    if (germanFlag_2.status === PsychoJS.Status.STARTED) {
    }
    
    frameRemains = 0.12 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if ((germanFlag_2.status === PsychoJS.Status.STARTED || germanFlag_2.status === PsychoJS.Status.FINISHED) && t >= frameRemains) {
      // keep track of stop time/frame for later
      germanFlag_2.tStop = t;  // not accounting for scr refresh
      germanFlag_2.frameNStop = frameN;  // exact frame index
      // update status
      germanFlag_2.status = PsychoJS.Status.FINISHED;
      germanFlag_2.setAutoDraw(false);
    }
    
    
    // *englishFlag_2* updates
    if (t >= 0.0 && englishFlag_2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      englishFlag_2.tStart = t;  // (not accounting for frame time here)
      englishFlag_2.frameNStart = frameN;  // exact frame index
      
      englishFlag_2.setAutoDraw(true);
    }
    
    
    // if englishFlag_2 is active this frame...
    if (englishFlag_2.status === PsychoJS.Status.STARTED) {
    }
    
    frameRemains = 0.12 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if ((englishFlag_2.status === PsychoJS.Status.STARTED || englishFlag_2.status === PsychoJS.Status.FINISHED) && t >= frameRemains) {
      // keep track of stop time/frame for later
      englishFlag_2.tStop = t;  // not accounting for scr refresh
      englishFlag_2.frameNStop = frameN;  // exact frame index
      // update status
      englishFlag_2.status = PsychoJS.Status.FINISHED;
      englishFlag_2.setAutoDraw(false);
    }
    
    
    // *languageText_2* updates
    if (t >= 0.0 && languageText_2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      languageText_2.tStart = t;  // (not accounting for frame time here)
      languageText_2.frameNStart = frameN;  // exact frame index
      
      languageText_2.setAutoDraw(true);
    }
    
    
    // if languageText_2 is active this frame...
    if (languageText_2.status === PsychoJS.Status.STARTED) {
    }
    
    frameRemains = 0.12 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if ((languageText_2.status === PsychoJS.Status.STARTED || languageText_2.status === PsychoJS.Status.FINISHED) && t >= frameRemains) {
      // keep track of stop time/frame for later
      languageText_2.tStop = t;  // not accounting for scr refresh
      languageText_2.frameNStop = frameN;  // exact frame index
      // update status
      languageText_2.status = PsychoJS.Status.FINISHED;
      languageText_2.setAutoDraw(false);
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    languageClickedButtonComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine && routineTimer.getTime() > 0) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


var submitbutton_text;
function languageClickedButtonRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'languageClickedButton' ---
    languageClickedButtonComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('languageClickedButton.stopped', globalClock.getTime());
    if ((languageChoice === "ger")) {
        submitbutton_text = "Weiter";
    } else {
        submitbutton_text = "Submit";
    }
    if (routineForceEnded) {
        routineTimer.reset();} else if (languageClickedButtonMaxDurationReached) {
        languageClickedButtonClock.add(languageClickedButtonMaxDuration);
    } else {
        languageClickedButtonClock.add(0.120000);
    }
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var textAssignmentMaxDurationReached;
var minutes_formatFixed;
var intro1;
var intro2;
var intro3;
var intro4;
var intro5;
var intro6;
var intro7;
var intro8;
var intro9;
var intro10;
var intro11;
var intro1_space;
var intro2_space;
var intro3_space;
var intro4_space;
var continueText;
var playText;
var score_text;
var score_endText;
var round_text1;
var round_text2;
var level_text;
var endGameText;
var endingStatement;
var beginningStatement;
var textAssignmentMaxDuration;
var textAssignmentComponents;
function textAssignmentRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'textAssignment' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    textAssignmentClock.reset();
    routineTimer.reset();
    textAssignmentMaxDurationReached = false;
    // update component parameters for each repeat
    if (lastTimePlayed[1] < 10){
        minutes_formatFixed = "0" + lastTimePlayed[1].toString();
        }
    else{
        minutes_formatFixed = lastTimePlayed[1].toString();
        }
    
    if (languageChoice == "de"){
        intro1 = "resources/Introduction_German/Intro_german_1.png";
        intro2 = "resources/Introduction_German/Intro_german_2.png";
        intro3 = "resources/Introduction_German/Intro_german_3.png";
        intro4 = "resources/Introduction_German/Intro_german_4.png";
        intro5 = "resources/Introduction_German/Intro_german_5.png";
        intro6 = "resources/Introduction_German/Intro_german_6.png";
        intro7 = "resources/Introduction_German/Intro_german_7.png";
        intro8 = "resources/Introduction_German/Intro_german_8.png";
        intro9 = "resources/Introduction_German/Intro_german_9.png";
        intro10 = "resources/Introduction_German/Intro_german_10.png";
        intro11 = "resources/Introduction_German/Intro_german_11.png";
        intro1_space = "resources/Introduction_German/Intro_german_1_space.png";
        intro2_space = "resources/Introduction_German/Intro_german_2_space.png";
        intro3_space = "resources/Introduction_German/Intro_german_3_space.png";
        intro4_space = "resources/Introduction_German/Intro_german_4_space.png";
        
        continueText = "Weiter";
        playText = "Spielen";
        score_text = "Score: ";
        score_endText = "Gesamtscore: ";
        round_text1 = "Runde ";
        round_text2 = " von 150";
        level_text = "Level: ";
        endGameText = "Spiel beenden";
        endingStatement = "Das Level ist nun zu Ende.";
        beginningStatement = "Level " + session_n.toString();
        
        if (cantPlayReason == "time"){
            cantPlayReasonText = "Sie haben um " + lastTimePlayed[0].toString() + ":" + minutes_formatFixed.toString() + " Uhr bereits gespielt." + "\n" + "Sie dürfen zwei Stunde nach Ihrem letzten Spiel nochmal spielen!"
        }else if (cantPlayReason == "day"){
            cantPlayReasonText = "Es kann maximal ein Level am Tag gespielt werden. Morgen können Sie wieder spielen.";
            }
        else if(cantPlayReason == "firstDayLimit"){
                cantPlayReasonText = "Die ersten fünf Level konnten so gespielt werden. Ab jetzt kann maximal ein Level am Tag gespielt werden. Versuchen Sie es morgen erneut.";
            }
        else if (cantPlayReason == "endOfGame"){
            cantPlayReasonText = "Sie können nicht mehr spielen, die Demo ist nun zu Ende."
            }
    
            
        
    }else if (languageChoice == "en"){
        intro1 = "resources/Introduction_English/Intro_English_1.png";
        intro2 = "resources/Introduction_English/Intro_English_2.png";
        intro3 = "resources/Introduction_English/Intro_English_3.png";
        intro4 = "resources/Introduction_English/Intro_English_4.jpg";
        intro5 = "resources/Introduction_English/Intro_English_5.jpg";
        intro6 = "resources/Introduction_English/Intro_English_6.jpg";
        intro7 = "resources/Introduction_English/Intro_English_7.jpg";
        intro8 = "resources/Introduction_English/Intro_English_8.png";
        intro9 = "resources/Introduction_English/Intro_english_9.png";
        intro10 = "resources/Introduction_English/Intro_English_10.png"; 
        intro11 = "resources/Introduction_English/Intro_English_11.png";
        intro1_space = "resources/Introduction_English/Intro_English_1_space.png";
        intro2_space = "resources/Introduction_English/Intro_English_2_space.png";
        intro3_space = "resources/Introduction_English/Intro_English_3_space.png";
        intro4_space = "resources/Introduction_English/Intro_English_4_space.png";
    
        continueText = "Continue";
        playText = "Play";
        score_text = "Score: ";
        score_endText = "Total Score: ";
        round_text1 = "Round ";
        round_text2 = " of 150";
        level_text = "Level: ";
        endGameText = "End game";
        endingStatement = "The level is now over.";
        beginningStatement = "Level " + session_n.toString();
        
        if (cantPlayReason == "time"){
            cantPlayReasonText = "You've already played at " + lastTimePlayed[0].toString() + ":" + minutes_formatFixed.toString() + "." + "\n" + "You can play again two hours after your last game!"
        }else if (cantPlayReason == "day"){
            cantPlayReasonText = "You can only play one level a day. Try again tomorrow.";
            }
        else if(cantPlayReason == "firstDayLimit"){
                cantPlayReasonText = "The first five levels could be played right away. From now on, you can play a maximum of one level per day. Try again tomorrow.";
            }
        else if (cantPlayReason == "endOfGame"){
                cantPlayReasonText = "You can't play anymore, the demo is now over."
                }
    
    }
    
    psychoJS.experiment.addData('textAssignment.started', globalClock.getTime());
    textAssignmentMaxDuration = null
    // keep track of which components have finished
    textAssignmentComponents = [];
    
    textAssignmentComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function textAssignmentRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'textAssignment' ---
    // get current time
    t = textAssignmentClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    textAssignmentComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function textAssignmentRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'textAssignment' ---
    textAssignmentComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('textAssignment.stopped', globalClock.getTime());
    // the Routine "textAssignment" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var timingIssueMaxDurationReached;
var timingIssueMaxDuration;
var timingIssueComponents;
function timingIssueRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'timingIssue' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    timingIssueClock.reset();
    routineTimer.reset();
    timingIssueMaxDurationReached = false;
    // update component parameters for each repeat
    emptyBackground_5.setImage('resources/alternative_screen2.png');
    informationTextbox.setText(cantPlayReasonText);
    psychoJS.experiment.addData('timingIssue.started', globalClock.getTime());
    timingIssueMaxDuration = null
    // keep track of which components have finished
    timingIssueComponents = [];
    timingIssueComponents.push(emptyBackground_5);
    timingIssueComponents.push(informationTextbox);
    
    timingIssueComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function timingIssueRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'timingIssue' ---
    // get current time
    t = timingIssueClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *emptyBackground_5* updates
    if (t >= 0.0 && emptyBackground_5.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      emptyBackground_5.tStart = t;  // (not accounting for frame time here)
      emptyBackground_5.frameNStart = frameN;  // exact frame index
      
      emptyBackground_5.setAutoDraw(true);
    }
    
    
    // if emptyBackground_5 is active this frame...
    if (emptyBackground_5.status === PsychoJS.Status.STARTED) {
    }
    
    frameRemains = 0.0 + timingIssueDisplayDuration - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (emptyBackground_5.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      // keep track of stop time/frame for later
      emptyBackground_5.tStop = t;  // not accounting for scr refresh
      emptyBackground_5.frameNStop = frameN;  // exact frame index
      // update status
      emptyBackground_5.status = PsychoJS.Status.FINISHED;
      emptyBackground_5.setAutoDraw(false);
    }
    
    
    // *informationTextbox* updates
    if (t >= 0.0 && informationTextbox.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      informationTextbox.tStart = t;  // (not accounting for frame time here)
      informationTextbox.frameNStart = frameN;  // exact frame index
      
      informationTextbox.setAutoDraw(true);
    }
    
    
    // if informationTextbox is active this frame...
    if (informationTextbox.status === PsychoJS.Status.STARTED) {
    }
    
    frameRemains = 0.0 + timingIssueDisplayDuration - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (informationTextbox.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      // keep track of stop time/frame for later
      informationTextbox.tStop = t;  // not accounting for scr refresh
      informationTextbox.frameNStop = frameN;  // exact frame index
      // update status
      informationTextbox.status = PsychoJS.Status.FINISHED;
      informationTextbox.setAutoDraw(false);
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    timingIssueComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function timingIssueRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'timingIssue' ---
    timingIssueComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('timingIssue.stopped', globalClock.getTime());
    return quitPsychoJS('Thank you for your participation', false);
    // the Routine "timingIssue" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var global_varsMaxDurationReached;
var global_varsMaxDuration;
var global_varsComponents;
function global_varsRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'global_vars' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    global_varsClock.reset();
    routineTimer.reset();
    global_varsMaxDurationReached = false;
    // update component parameters for each repeat
    psychoJS.experiment.addData('global_vars.started', globalClock.getTime());
    global_varsMaxDuration = null
    // keep track of which components have finished
    global_varsComponents = [];
    
    global_varsComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function global_varsRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'global_vars' ---
    // get current time
    t = global_varsClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    global_varsComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function global_varsRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'global_vars' ---
    global_varsComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('global_vars.stopped', globalClock.getTime());
    // the Routine "global_vars" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var device_selectionMaxDurationReached;
var yrange;
var last_xrange;
var pos_sourcetext;
var device_text;
var device_list;
var device_selectionMaxDuration;
var device_selectionComponents;
function device_selectionRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'device_selection' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    device_selectionClock.reset();
    routineTimer.reset();
    device_selectionMaxDurationReached = false;
    // update component parameters for each repeat
    // window size
    window_height = window.innerHeight;
    window_width = window.innerWidth;
    xrange = (window_width / window_height);
    yrange = (window_height / window_width);
    last_xrange = xrange;
    pos_sourcetext = [(0.3 * Math.max(1, xrange)), ((- 0.48) * Math.max(1, yrange))];
    
    // define texts
    if ((languageChoice === "de")) {
        device_text = "Bitte w\u00e4hlen Sie das Ger\u00e4t aus, welches Sie gerade benutzen.";
        device_list = ["PC/Laptop", "Smartphone", "Tablet"];
    } else {
        device_text = "Please select the device you are currently using.";
        device_list = ["PC/Laptop", "Smartphone", "Tablet"];
    }
    
    textbox_deviceselection.setText(device_text);
    textbox_PC.setText(device_list[0]);
    textbox_smartphone.setText(device_list[1]);
    textbox_tablet.setText(device_list[2]);
    // setup some python lists for storing info about the mouse_deviceselection
    mouse_deviceselection.clicked_name = [];
    gotValidClick = false; // until a click is received
    device_selectionMaxDuration = null
    // keep track of which components have finished
    device_selectionComponents = [];
    device_selectionComponents.push(textbox_deviceselection);
    device_selectionComponents.push(button_PC);
    device_selectionComponents.push(button_smartphone);
    device_selectionComponents.push(button_tablet);
    device_selectionComponents.push(image_PC);
    device_selectionComponents.push(image_smartphone);
    device_selectionComponents.push(image_tablet);
    device_selectionComponents.push(textbox_PC);
    device_selectionComponents.push(textbox_smartphone);
    device_selectionComponents.push(textbox_tablet);
    device_selectionComponents.push(mouse_deviceselection);
    device_selectionComponents.push(textbox_sourceicons);
    
    device_selectionComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


var button_PC_opacity;
var button_smartphone_opacity;
var button_tablet_opacity;
function device_selectionRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'device_selection' ---
    // get current time
    t = device_selectionClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    // Run 'Each Frame' code from code_deviceselection
    // hovereffect
    if ((! mobile_device)) {
        if (button_PC.contains(mouse_deviceselection)) {
            button_PC_opacity = opacity2;
        } else {
            button_PC_opacity = opacity1;
        }
        if (button_smartphone.contains(mouse_deviceselection)) {
            button_smartphone_opacity = opacity2;
        } else {
            button_smartphone_opacity = opacity1;
        }
        if (button_tablet.contains(mouse_deviceselection)) {
            button_tablet_opacity = opacity2;
        } else {
            button_tablet_opacity = opacity1;
        }
    }
    
    // window size
    window_height = window.innerHeight;
    window_width = window.innerWidth;
    xrange = (window_width / window_height);
    if ((xrange !== last_xrange)) {
        // size changed
        last_xrange = xrange;
        yrange = (window_height / window_width);
        pos_sourcetext = [(0.3 * Math.max(1, xrange)), ((- 0.48) * Math.max(1, yrange))];
    }
    
    
    // *textbox_deviceselection* updates
    if (t >= 0.0 && textbox_deviceselection.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      textbox_deviceselection.tStart = t;  // (not accounting for frame time here)
      textbox_deviceselection.frameNStart = frameN;  // exact frame index
      
      textbox_deviceselection.setAutoDraw(true);
    }
    
    
    // if textbox_deviceselection is active this frame...
    if (textbox_deviceselection.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *button_PC* updates
    if (t >= 0.0 && button_PC.status === PsychoJS.Status.NOT_STARTED) {
      // update params
      button_PC.setOpacity(button_PC_opacity, false);
      // keep track of start time/frame for later
      button_PC.tStart = t;  // (not accounting for frame time here)
      button_PC.frameNStart = frameN;  // exact frame index
      
      button_PC.setAutoDraw(true);
    }
    
    
    // if button_PC is active this frame...
    if (button_PC.status === PsychoJS.Status.STARTED) {
      // update params
      button_PC.setOpacity(button_PC_opacity, false);
    }
    
    
    // *button_smartphone* updates
    if (t >= 0.0 && button_smartphone.status === PsychoJS.Status.NOT_STARTED) {
      // update params
      button_smartphone.setOpacity(button_smartphone_opacity, false);
      // keep track of start time/frame for later
      button_smartphone.tStart = t;  // (not accounting for frame time here)
      button_smartphone.frameNStart = frameN;  // exact frame index
      
      button_smartphone.setAutoDraw(true);
    }
    
    
    // if button_smartphone is active this frame...
    if (button_smartphone.status === PsychoJS.Status.STARTED) {
      // update params
      button_smartphone.setOpacity(button_smartphone_opacity, false);
    }
    
    
    // *button_tablet* updates
    if (t >= 0.0 && button_tablet.status === PsychoJS.Status.NOT_STARTED) {
      // update params
      button_tablet.setOpacity(button_tablet_opacity, false);
      // keep track of start time/frame for later
      button_tablet.tStart = t;  // (not accounting for frame time here)
      button_tablet.frameNStart = frameN;  // exact frame index
      
      button_tablet.setAutoDraw(true);
    }
    
    
    // if button_tablet is active this frame...
    if (button_tablet.status === PsychoJS.Status.STARTED) {
      // update params
      button_tablet.setOpacity(button_tablet_opacity, false);
    }
    
    
    // *image_PC* updates
    if (t >= 0.0 && image_PC.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      image_PC.tStart = t;  // (not accounting for frame time here)
      image_PC.frameNStart = frameN;  // exact frame index
      
      image_PC.setAutoDraw(true);
    }
    
    
    // if image_PC is active this frame...
    if (image_PC.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *image_smartphone* updates
    if (t >= 0.0 && image_smartphone.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      image_smartphone.tStart = t;  // (not accounting for frame time here)
      image_smartphone.frameNStart = frameN;  // exact frame index
      
      image_smartphone.setAutoDraw(true);
    }
    
    
    // if image_smartphone is active this frame...
    if (image_smartphone.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *image_tablet* updates
    if (t >= 0.0 && image_tablet.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      image_tablet.tStart = t;  // (not accounting for frame time here)
      image_tablet.frameNStart = frameN;  // exact frame index
      
      image_tablet.setAutoDraw(true);
    }
    
    
    // if image_tablet is active this frame...
    if (image_tablet.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *textbox_PC* updates
    if (t >= 0.0 && textbox_PC.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      textbox_PC.tStart = t;  // (not accounting for frame time here)
      textbox_PC.frameNStart = frameN;  // exact frame index
      
      textbox_PC.setAutoDraw(true);
    }
    
    
    // if textbox_PC is active this frame...
    if (textbox_PC.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *textbox_smartphone* updates
    if (t >= 0.0 && textbox_smartphone.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      textbox_smartphone.tStart = t;  // (not accounting for frame time here)
      textbox_smartphone.frameNStart = frameN;  // exact frame index
      
      textbox_smartphone.setAutoDraw(true);
    }
    
    
    // if textbox_smartphone is active this frame...
    if (textbox_smartphone.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *textbox_tablet* updates
    if (t >= 0.0 && textbox_tablet.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      textbox_tablet.tStart = t;  // (not accounting for frame time here)
      textbox_tablet.frameNStart = frameN;  // exact frame index
      
      textbox_tablet.setAutoDraw(true);
    }
    
    
    // if textbox_tablet is active this frame...
    if (textbox_tablet.status === PsychoJS.Status.STARTED) {
    }
    
    // *mouse_deviceselection* updates
    if (t >= 0.0 && mouse_deviceselection.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      mouse_deviceselection.tStart = t;  // (not accounting for frame time here)
      mouse_deviceselection.frameNStart = frameN;  // exact frame index
      
      mouse_deviceselection.status = PsychoJS.Status.STARTED;
      mouse_deviceselection.mouseClock.reset();
      prevButtonState = mouse_deviceselection.getPressed();  // if button is down already this ISN'T a new click
    }
    
    // if mouse_deviceselection is active this frame...
    if (mouse_deviceselection.status === PsychoJS.Status.STARTED) {
      _mouseButtons = mouse_deviceselection.getPressed();
      if (!_mouseButtons.every( (e,i,) => (e == prevButtonState[i]) )) { // button state changed?
        prevButtonState = _mouseButtons;
        if (_mouseButtons.reduce( (e, acc) => (e+acc) ) > 0) { // state changed to a new click
          // check if the mouse was inside our 'clickable' objects
          gotValidClick = false;
          mouse_deviceselection.clickableObjects = eval([button_PC, button_smartphone, button_tablet])
          ;// make sure the mouse's clickable objects are an array
          if (!Array.isArray(mouse_deviceselection.clickableObjects)) {
              mouse_deviceselection.clickableObjects = [mouse_deviceselection.clickableObjects];
          }
          // iterate through clickable objects and check each
          for (const obj of mouse_deviceselection.clickableObjects) {
              if (obj.contains(mouse_deviceselection)) {
                  gotValidClick = true;
                  mouse_deviceselection.clicked_name.push(obj.name);
              }
          }
          // check if the mouse was inside our 'clickable' objects
          gotValidClick = false;
          mouse_deviceselection.clickableObjects = eval([button_PC, button_smartphone, button_tablet])
          ;// make sure the mouse's clickable objects are an array
          if (!Array.isArray(mouse_deviceselection.clickableObjects)) {
              mouse_deviceselection.clickableObjects = [mouse_deviceselection.clickableObjects];
          }
          // iterate through clickable objects and check each
          for (const obj of mouse_deviceselection.clickableObjects) {
              if (obj.contains(mouse_deviceselection)) {
                  gotValidClick = true;
                  mouse_deviceselection.clicked_name.push(obj.name);
              }
          }
          if (gotValidClick === true) { // end routine on response
            continueRoutine = false;
          }
        }
      }
    }
    
    // *textbox_sourceicons* updates
    if (t >= 0.0 && textbox_sourceicons.status === PsychoJS.Status.NOT_STARTED) {
      // update params
      textbox_sourceicons.setPos(pos_sourcetext, false);
      // keep track of start time/frame for later
      textbox_sourceicons.tStart = t;  // (not accounting for frame time here)
      textbox_sourceicons.frameNStart = frameN;  // exact frame index
      
      textbox_sourceicons.setAutoDraw(true);
    }
    
    
    // if textbox_sourceicons is active this frame...
    if (textbox_sourceicons.status === PsychoJS.Status.STARTED) {
      // update params
      textbox_sourceicons.setPos(pos_sourcetext, false);
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    device_selectionComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


var used_device;
function device_selectionRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'device_selection' ---
    device_selectionComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    // get chosen device
    if ((mouse_deviceselection.clicked_name[0] === "button_PC")) {
        mobile_device = false;
        device = "PC/Laptop";
        used_device = "desktop";
    } else {
        mobile_device = true;
        if ((mouse_deviceselection.clicked_name[0] === "button_smartphone")) {
            device = "Smartphone";
            used_device = "mobile";
        } else {
            device = "Tablet";
            used_device = "mobile";
        }
    }
    
    // store chosen device
    expInfo["device"] = device;
    
    // store data for psychoJS.experiment (ExperimentHandler)
    // the Routine "device_selection" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var mobileLandscapeMaxDurationReached;
var mobileLandscapeMaxDuration;
var mobileLandscapeComponents;
function mobileLandscapeRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'mobileLandscape' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    mobileLandscapeClock.reset();
    routineTimer.reset();
    mobileLandscapeMaxDurationReached = false;
    // update component parameters for each repeat
    // Run 'Begin Routine' code from code_landscape
    // prepare text
    if ((languageChoice === "de")) {
        requestLandscapeText = "Falls Sie das Experiment an einem Mobilger\u00e4t durchf\u00fchren, verwenden Sie bitte das Querformat und bleiben Sie bitte im Vollbildmodus. Andernfalls kann es zu Darstellungsfehlern kommen.";
    } else {
        requestLandscapeText = "If you are conducting the experiment on a mobile device, please use landscape format and stay in full screen mode. Otherwise, display problems may occur.";
    }
    
    // only run routine if a mobile device is used
    if ((! mobile_device)) {
        continueRoutine = false;
    }
    
    textbox_requestLandscape.setText(requestLandscapeText);
    textbox_submitLandscape.setText(submitbutton_text);
    // setup some python lists for storing info about the mouse_landscape
    // current position of the mouse:
    mouse_landscape.x = [];
    mouse_landscape.y = [];
    mouse_landscape.leftButton = [];
    mouse_landscape.midButton = [];
    mouse_landscape.rightButton = [];
    mouse_landscape.time = [];
    mouse_landscape.clicked_name = [];
    gotValidClick = false; // until a click is received
    psychoJS.experiment.addData('mobileLandscape.started', globalClock.getTime());
    mobileLandscapeMaxDuration = null
    // keep track of which components have finished
    mobileLandscapeComponents = [];
    mobileLandscapeComponents.push(textbox_requestLandscape);
    mobileLandscapeComponents.push(image_tiltphone);
    mobileLandscapeComponents.push(textbox_sourcetilt);
    mobileLandscapeComponents.push(polygon_landscape);
    mobileLandscapeComponents.push(textbox_submitLandscape);
    mobileLandscapeComponents.push(mouse_landscape);
    
    mobileLandscapeComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


var _mouseXYs;
function mobileLandscapeRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'mobileLandscape' ---
    // get current time
    t = mobileLandscapeClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *textbox_requestLandscape* updates
    if (t >= 0.0 && textbox_requestLandscape.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      textbox_requestLandscape.tStart = t;  // (not accounting for frame time here)
      textbox_requestLandscape.frameNStart = frameN;  // exact frame index
      
      textbox_requestLandscape.setAutoDraw(true);
    }
    
    
    // if textbox_requestLandscape is active this frame...
    if (textbox_requestLandscape.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *image_tiltphone* updates
    if (t >= 0.0 && image_tiltphone.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      image_tiltphone.tStart = t;  // (not accounting for frame time here)
      image_tiltphone.frameNStart = frameN;  // exact frame index
      
      image_tiltphone.setAutoDraw(true);
    }
    
    
    // if image_tiltphone is active this frame...
    if (image_tiltphone.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *textbox_sourcetilt* updates
    if (t >= 0.0 && textbox_sourcetilt.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      textbox_sourcetilt.tStart = t;  // (not accounting for frame time here)
      textbox_sourcetilt.frameNStart = frameN;  // exact frame index
      
      textbox_sourcetilt.setAutoDraw(true);
    }
    
    
    // if textbox_sourcetilt is active this frame...
    if (textbox_sourcetilt.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *polygon_landscape* updates
    if (t >= 0.0 && polygon_landscape.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      polygon_landscape.tStart = t;  // (not accounting for frame time here)
      polygon_landscape.frameNStart = frameN;  // exact frame index
      
      polygon_landscape.setAutoDraw(true);
    }
    
    
    // if polygon_landscape is active this frame...
    if (polygon_landscape.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *textbox_submitLandscape* updates
    if (t >= 0.0 && textbox_submitLandscape.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      textbox_submitLandscape.tStart = t;  // (not accounting for frame time here)
      textbox_submitLandscape.frameNStart = frameN;  // exact frame index
      
      textbox_submitLandscape.setAutoDraw(true);
    }
    
    
    // if textbox_submitLandscape is active this frame...
    if (textbox_submitLandscape.status === PsychoJS.Status.STARTED) {
    }
    
    // *mouse_landscape* updates
    if (t >= 0.0 && mouse_landscape.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      mouse_landscape.tStart = t;  // (not accounting for frame time here)
      mouse_landscape.frameNStart = frameN;  // exact frame index
      
      mouse_landscape.status = PsychoJS.Status.STARTED;
      mouse_landscape.mouseClock.reset();
      prevButtonState = mouse_landscape.getPressed();  // if button is down already this ISN'T a new click
    }
    
    // if mouse_landscape is active this frame...
    if (mouse_landscape.status === PsychoJS.Status.STARTED) {
      _mouseButtons = mouse_landscape.getPressed();
      if (!_mouseButtons.every( (e,i,) => (e == prevButtonState[i]) )) { // button state changed?
        prevButtonState = _mouseButtons;
        if (_mouseButtons.reduce( (e, acc) => (e+acc) ) > 0) { // state changed to a new click
          // check if the mouse was inside our 'clickable' objects
          gotValidClick = false;
          mouse_landscape.clickableObjects = eval(polygon_landscape)
          ;// make sure the mouse's clickable objects are an array
          if (!Array.isArray(mouse_landscape.clickableObjects)) {
              mouse_landscape.clickableObjects = [mouse_landscape.clickableObjects];
          }
          // iterate through clickable objects and check each
          for (const obj of mouse_landscape.clickableObjects) {
              if (obj.contains(mouse_landscape)) {
                  gotValidClick = true;
                  mouse_landscape.clicked_name.push(obj.name);
              }
          }
          if (!gotValidClick) {
              mouse_landscape.clicked_name.push(null);
          }
          _mouseXYs = mouse_landscape.getPos();
          mouse_landscape.x.push(_mouseXYs[0]);
          mouse_landscape.y.push(_mouseXYs[1]);
          mouse_landscape.leftButton.push(_mouseButtons[0]);
          mouse_landscape.midButton.push(_mouseButtons[1]);
          mouse_landscape.rightButton.push(_mouseButtons[2]);
          mouse_landscape.time.push(mouse_landscape.mouseClock.getTime());
          if (gotValidClick === true) { // end routine on response
            continueRoutine = false;
          }
        }
      }
    }
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    mobileLandscapeComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function mobileLandscapeRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'mobileLandscape' ---
    mobileLandscapeComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('mobileLandscape.stopped', globalClock.getTime());
    // store data for psychoJS.experiment (ExperimentHandler)
    psychoJS.experiment.addData('mouse_landscape.x', mouse_landscape.x);
    psychoJS.experiment.addData('mouse_landscape.y', mouse_landscape.y);
    psychoJS.experiment.addData('mouse_landscape.leftButton', mouse_landscape.leftButton);
    psychoJS.experiment.addData('mouse_landscape.midButton', mouse_landscape.midButton);
    psychoJS.experiment.addData('mouse_landscape.rightButton', mouse_landscape.rightButton);
    psychoJS.experiment.addData('mouse_landscape.time', mouse_landscape.time);
    psychoJS.experiment.addData('mouse_landscape.clicked_name', mouse_landscape.clicked_name);
    
    // the Routine "mobileLandscape" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var load_instructionsMaxDurationReached;
var load_instructionsMaxDuration;
var load_instructionsComponents;
function load_instructionsRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'load_instructions' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    load_instructionsClock.reset();
    routineTimer.reset();
    load_instructionsMaxDurationReached = false;
    // update component parameters for each repeat
    psychoJS.experiment.addData('load_instructions.started', globalClock.getTime());
    load_instructionsMaxDuration = null
    // keep track of which components have finished
    load_instructionsComponents = [];
    
    load_instructionsComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function load_instructionsRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'load_instructions' ---
    // get current time
    t = load_instructionsClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    load_instructionsComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function load_instructionsRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'load_instructions' ---
    load_instructionsComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('load_instructions.stopped', globalClock.getTime());
    // the Routine "load_instructions" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var emaInstructionsMaxDurationReached;
var emaInstructions_text;
var emaInstructionsMaxDuration;
var emaInstructionsComponents;
function emaInstructionsRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'emaInstructions' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    emaInstructionsClock.reset();
    routineTimer.reset();
    emaInstructionsMaxDurationReached = false;
    // update component parameters for each repeat
    // text options
    if ((languageChoice === "de")) {
        emaInstructions_text = emaInstr_ger;
    } else {
        emaInstructions_text = emaInstr_eng;
    }
    
    // make up for wrong line-breaks when reading file with javascript
    emaInstructions_text = emaInstructions_text.split('\\n').join('\n');
    textbox_instructions.setText(emaInstructions_text);
    // setup some python lists for storing info about the mouse_instructions
    mouse_instructions.clicked_name = [];
    gotValidClick = false; // until a click is received
    textbox_submitbutton.setText(submitbutton_text);
    emaInstructionsMaxDuration = null
    // keep track of which components have finished
    emaInstructionsComponents = [];
    emaInstructionsComponents.push(textbox_instructions);
    emaInstructionsComponents.push(mouse_instructions);
    emaInstructionsComponents.push(polygon_submitbutton);
    emaInstructionsComponents.push(textbox_submitbutton);
    
    emaInstructionsComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function emaInstructionsRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'emaInstructions' ---
    // get current time
    t = emaInstructionsClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    // Hovereffect for submitbutton
    if ((! mobile_device)) {
        if (polygon_submitbutton.contains(mouse_instructions)) {
            submitbutton_opacity = opacity2;
        } else {
            submitbutton_opacity = opacity1;
        }
    }
    
    
    // *textbox_instructions* updates
    if (t >= 0.0 && textbox_instructions.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      textbox_instructions.tStart = t;  // (not accounting for frame time here)
      textbox_instructions.frameNStart = frameN;  // exact frame index
      
      textbox_instructions.setAutoDraw(true);
    }
    
    
    // if textbox_instructions is active this frame...
    if (textbox_instructions.status === PsychoJS.Status.STARTED) {
    }
    
    // *mouse_instructions* updates
    if (t >= 0.5 && mouse_instructions.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      mouse_instructions.tStart = t;  // (not accounting for frame time here)
      mouse_instructions.frameNStart = frameN;  // exact frame index
      
      mouse_instructions.status = PsychoJS.Status.STARTED;
      mouse_instructions.mouseClock.reset();
      prevButtonState = mouse_instructions.getPressed();  // if button is down already this ISN'T a new click
    }
    
    // if mouse_instructions is active this frame...
    if (mouse_instructions.status === PsychoJS.Status.STARTED) {
      _mouseButtons = mouse_instructions.getPressed();
      if (!_mouseButtons.every( (e,i,) => (e == prevButtonState[i]) )) { // button state changed?
        prevButtonState = _mouseButtons;
        if (_mouseButtons.reduce( (e, acc) => (e+acc) ) > 0) { // state changed to a new click
          // check if the mouse was inside our 'clickable' objects
          gotValidClick = false;
          mouse_instructions.clickableObjects = eval([polygon_submitbutton])
          ;// make sure the mouse's clickable objects are an array
          if (!Array.isArray(mouse_instructions.clickableObjects)) {
              mouse_instructions.clickableObjects = [mouse_instructions.clickableObjects];
          }
          // iterate through clickable objects and check each
          for (const obj of mouse_instructions.clickableObjects) {
              if (obj.contains(mouse_instructions)) {
                  gotValidClick = true;
                  mouse_instructions.clicked_name.push(obj.name);
              }
          }
          // check if the mouse was inside our 'clickable' objects
          gotValidClick = false;
          mouse_instructions.clickableObjects = eval([polygon_submitbutton])
          ;// make sure the mouse's clickable objects are an array
          if (!Array.isArray(mouse_instructions.clickableObjects)) {
              mouse_instructions.clickableObjects = [mouse_instructions.clickableObjects];
          }
          // iterate through clickable objects and check each
          for (const obj of mouse_instructions.clickableObjects) {
              if (obj.contains(mouse_instructions)) {
                  gotValidClick = true;
                  mouse_instructions.clicked_name.push(obj.name);
              }
          }
          if (gotValidClick === true) { // end routine on response
            continueRoutine = false;
          }
        }
      }
    }
    
    // *polygon_submitbutton* updates
    if (t >= 0.0 && polygon_submitbutton.status === PsychoJS.Status.NOT_STARTED) {
      // update params
      polygon_submitbutton.setOpacity(submitbutton_opacity, false);
      // keep track of start time/frame for later
      polygon_submitbutton.tStart = t;  // (not accounting for frame time here)
      polygon_submitbutton.frameNStart = frameN;  // exact frame index
      
      polygon_submitbutton.setAutoDraw(true);
    }
    
    
    // if polygon_submitbutton is active this frame...
    if (polygon_submitbutton.status === PsychoJS.Status.STARTED) {
      // update params
      polygon_submitbutton.setOpacity(submitbutton_opacity, false);
    }
    
    
    // *textbox_submitbutton* updates
    if (t >= 0.0 && textbox_submitbutton.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      textbox_submitbutton.tStart = t;  // (not accounting for frame time here)
      textbox_submitbutton.frameNStart = frameN;  // exact frame index
      
      textbox_submitbutton.setAutoDraw(true);
    }
    
    
    // if textbox_submitbutton is active this frame...
    if (textbox_submitbutton.status === PsychoJS.Status.STARTED) {
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    emaInstructionsComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function emaInstructionsRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'emaInstructions' ---
    emaInstructionsComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    // store data for psychoJS.experiment (ExperimentHandler)
    // the Routine "emaInstructions" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var emaControllerMaxDurationReached;
var emaControllerMaxDuration;
var emaControllerComponents;
function emaControllerRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'emaController' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    emaControllerClock.reset();
    routineTimer.reset();
    emaControllerMaxDurationReached = false;
    // update component parameters for each repeat
    // Run 'Begin Routine' code from code_emaController
    // This routine sets the text and type of the next question, if it is not
    // skipped due to a preceeding question/response
    
    // handle data storage
    psychoJS.experiment.addData("VAS_questionNr", (questionloop.thisN + 1));
    // the emaTypeX-routines have to change this entry
    psychoJS.experiment.addData("VAS_response", "skipped");
    
    if (emaSkipNext) { 
        emaType = 0; // skip current question 
        emaSkipNext = false; // reset 
    } 
    else { 
        emaType = question_type; 
        //emaType = 10 // TODO: debug, delete, foobar 
        if ((languageChoice === "de")) { 
            emaQuestion = questionnaire_de; 
            } else { 
                emaQuestion = questionnaire_uk; 
            } 
    } 
    psychoJS.experiment.addData('emaController.started', globalClock.getTime());
    emaControllerMaxDuration = null
    // keep track of which components have finished
    emaControllerComponents = [];
    
    emaControllerComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function emaControllerRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'emaController' ---
    // get current time
    t = emaControllerClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    emaControllerComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function emaControllerRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'emaController' ---
    emaControllerComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('emaController.stopped', globalClock.getTime());
    // the Routine "emaController" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var emaType1MaxDurationReached;
var emaType1MaxDuration;
var emaType1Components;
function emaType1RoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'emaType1' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    emaType1Clock.reset();
    routineTimer.reset();
    emaType1MaxDurationReached = false;
    // update component parameters for each repeat
    // Run 'Begin Routine' code from code_emaType1
    // set anchortext according to language
    if ((languageChoice === "de")) {
        emaLabel1 = "\u00fcberhaupt nicht";
        emaLabel2 = "sehr";
    } else {
        emaLabel1 = "not at all";
        emaLabel2 = "very";
    }
    
    textbox_emaType1.setText(emaQuestion);
    slider_emaType1.reset()
    textbox_emaType1LeftAnchor.setText(emaLabel1);
    textbox_emaType1RightAnchor.setText(emaLabel2);
    textbox_submitbuttonType1.setText(submitbutton_text);
    // setup some python lists for storing info about the mouse_type1
    // current position of the mouse:
    mouse_type1.x = [];
    mouse_type1.y = [];
    mouse_type1.leftButton = [];
    mouse_type1.midButton = [];
    mouse_type1.rightButton = [];
    mouse_type1.time = [];
    gotValidClick = false; // until a click is received
    psychoJS.experiment.addData('emaType1.started', globalClock.getTime());
    emaType1MaxDuration = null
    // keep track of which components have finished
    emaType1Components = [];
    emaType1Components.push(textbox_emaType1);
    emaType1Components.push(slider_emaType1);
    emaType1Components.push(textbox_emaType1LeftAnchor);
    emaType1Components.push(textbox_emaType1RightAnchor);
    emaType1Components.push(polygon_submitbuttonType1);
    emaType1Components.push(textbox_submitbuttonType1);
    emaType1Components.push(mouse_type1);
    
    emaType1Components.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


var ratingDone;
var buttonPressed;
function emaType1RoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'emaType1' ---
    // get current time
    t = emaType1Clock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    // Hovereffect for submitbutton
    if ((! mobile_device)) {
        if (textbox_submitbuttonType1.contains(mouse_type1)) {
            submitbutton_opacity = opacity2;
        } else {
            submitbutton_opacity = opacity1;
        }
    }
    
    // submitbutton display condition
    ratingDone = slider_emaType1.getRating();
    if ((ratingDone !== undefined)) {
        ratingGiven = true;
    }
    
    // Check if submitbutton was pressed and end routine if true
    if ((ratingGiven && polygon_submitbuttonType1.contains(mouse_type1))) {
        buttonPressed = mouse_type1.getPressed()[0];
        if ((buttonPressed === 1)) {
            continueRoutine = false; // native PsychoJS var
        }
    }
    
    
    // *textbox_emaType1* updates
    if (t >= 0.0 && textbox_emaType1.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      textbox_emaType1.tStart = t;  // (not accounting for frame time here)
      textbox_emaType1.frameNStart = frameN;  // exact frame index
      
      textbox_emaType1.setAutoDraw(true);
    }
    
    
    // if textbox_emaType1 is active this frame...
    if (textbox_emaType1.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *slider_emaType1* updates
    if (t >= 0.0 && slider_emaType1.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      slider_emaType1.tStart = t;  // (not accounting for frame time here)
      slider_emaType1.frameNStart = frameN;  // exact frame index
      
      slider_emaType1.setAutoDraw(true);
    }
    
    
    // if slider_emaType1 is active this frame...
    if (slider_emaType1.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *textbox_emaType1LeftAnchor* updates
    if (t >= 0.0 && textbox_emaType1LeftAnchor.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      textbox_emaType1LeftAnchor.tStart = t;  // (not accounting for frame time here)
      textbox_emaType1LeftAnchor.frameNStart = frameN;  // exact frame index
      
      textbox_emaType1LeftAnchor.setAutoDraw(true);
    }
    
    
    // if textbox_emaType1LeftAnchor is active this frame...
    if (textbox_emaType1LeftAnchor.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *textbox_emaType1RightAnchor* updates
    if (t >= 0.0 && textbox_emaType1RightAnchor.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      textbox_emaType1RightAnchor.tStart = t;  // (not accounting for frame time here)
      textbox_emaType1RightAnchor.frameNStart = frameN;  // exact frame index
      
      textbox_emaType1RightAnchor.setAutoDraw(true);
    }
    
    
    // if textbox_emaType1RightAnchor is active this frame...
    if (textbox_emaType1RightAnchor.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *polygon_submitbuttonType1* updates
    if ((ratingGiven) && polygon_submitbuttonType1.status === PsychoJS.Status.NOT_STARTED) {
      // update params
      polygon_submitbuttonType1.setOpacity(submitbutton_opacity, false);
      // keep track of start time/frame for later
      polygon_submitbuttonType1.tStart = t;  // (not accounting for frame time here)
      polygon_submitbuttonType1.frameNStart = frameN;  // exact frame index
      
      polygon_submitbuttonType1.setAutoDraw(true);
    }
    
    
    // if polygon_submitbuttonType1 is active this frame...
    if (polygon_submitbuttonType1.status === PsychoJS.Status.STARTED) {
      // update params
      polygon_submitbuttonType1.setOpacity(submitbutton_opacity, false);
    }
    
    
    // *textbox_submitbuttonType1* updates
    if ((ratingGiven) && textbox_submitbuttonType1.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      textbox_submitbuttonType1.tStart = t;  // (not accounting for frame time here)
      textbox_submitbuttonType1.frameNStart = frameN;  // exact frame index
      
      textbox_submitbuttonType1.setAutoDraw(true);
    }
    
    
    // if textbox_submitbuttonType1 is active this frame...
    if (textbox_submitbuttonType1.status === PsychoJS.Status.STARTED) {
    }
    
    // *mouse_type1* updates
    if (t >= 0.0 && mouse_type1.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      mouse_type1.tStart = t;  // (not accounting for frame time here)
      mouse_type1.frameNStart = frameN;  // exact frame index
      
      mouse_type1.status = PsychoJS.Status.STARTED;
      mouse_type1.mouseClock.reset();
      prevButtonState = mouse_type1.getPressed();  // if button is down already this ISN'T a new click
    }
    
    // if mouse_type1 is active this frame...
    if (mouse_type1.status === PsychoJS.Status.STARTED) {
      _mouseButtons = mouse_type1.getPressed();
      if (!_mouseButtons.every( (e,i,) => (e == prevButtonState[i]) )) { // button state changed?
        prevButtonState = _mouseButtons;
        if (_mouseButtons.reduce( (e, acc) => (e+acc) ) > 0) { // state changed to a new click
          _mouseXYs = mouse_type1.getPos();
          mouse_type1.x.push(_mouseXYs[0]);
          mouse_type1.y.push(_mouseXYs[1]);
          mouse_type1.leftButton.push(_mouseButtons[0]);
          mouse_type1.midButton.push(_mouseButtons[1]);
          mouse_type1.rightButton.push(_mouseButtons[2]);
          mouse_type1.time.push(mouse_type1.mouseClock.getTime());
        }
      }
    }
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    emaType1Components.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function emaType1RoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'emaType1' ---
    emaType1Components.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('emaType1.stopped', globalClock.getTime());
    // save result for eval if next question shall skip
    emaResponse = slider_emaType1.getRating();
    
    ratingGiven = false;
    
    psychoJS.experiment.addData('slider_emaType1.response', slider_emaType1.getRating());
    psychoJS.experiment.addData('slider_emaType1.rt', slider_emaType1.getRT());
    // store data for psychoJS.experiment (ExperimentHandler)
    psychoJS.experiment.addData('mouse_type1.x', mouse_type1.x);
    psychoJS.experiment.addData('mouse_type1.y', mouse_type1.y);
    psychoJS.experiment.addData('mouse_type1.leftButton', mouse_type1.leftButton);
    psychoJS.experiment.addData('mouse_type1.midButton', mouse_type1.midButton);
    psychoJS.experiment.addData('mouse_type1.rightButton', mouse_type1.rightButton);
    psychoJS.experiment.addData('mouse_type1.time', mouse_type1.time);
    
    // the Routine "emaType1" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var emaType2MaxDurationReached;
var boxCount;
var gaps;
var dist;
var emaType2MaxDuration;
var emaType2Components;
function emaType2RoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'emaType2' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    emaType2Clock.reset();
    routineTimer.reset();
    emaType2MaxDurationReached = false;
    // update component parameters for each repeat
    // Run 'Begin Routine' code from code_emaType2
    // compute checbox positions
    boxCount = 6;
    gaps = (boxCount - 1); // amount of gaps between boxes
    dist = (sliderW / gaps); // distance between boxes
    checkBox1x = ((- sliderW) / 2);
    checkBox2x = (((- sliderW) / 2) + dist);
    checkBox3x = (((- sliderW) / 2) + (dist * 2));
    checkBox4x = (((- sliderW) / 2) + (dist * 3));
    checkBox5x = (((- sliderW) / 2) + (dist * 4));
    checkBox6x = (((- sliderW) / 2) + (dist * 5));
    
    textbox_emaType2.setText(emaQuestion);
    slider_emaType2.reset()
    textbox_submitbuttonType2.setText(submitbutton_text);
    // setup some python lists for storing info about the mouse_type2
    // current position of the mouse:
    mouse_type2.x = [];
    mouse_type2.y = [];
    mouse_type2.leftButton = [];
    mouse_type2.midButton = [];
    mouse_type2.rightButton = [];
    mouse_type2.time = [];
    gotValidClick = false; // until a click is received
    textbox_emaType2Box1.setPos([checkBox1x, sliderY]);
    textbox_emaType2Box2.setPos([checkBox2x, sliderY]);
    textbox_emaType2Box3.setPos([checkBox3x, sliderY]);
    textbox_emaType2Box4.setPos([checkBox4x, sliderY]);
    textbox_emaType2Box5.setPos([checkBox5x, sliderY]);
    textbox_emaType2Box6.setPos([checkBox6x, sliderY]);
    textbox_emaType2Label1.setPos([checkBox1x, anchorY]);
    textbox_emaType2Label2.setPos([checkBox2x, anchorY]);
    textbox_emaType2Label3.setPos([checkBox3x, anchorY]);
    textbox_emaType2Label4.setPos([checkBox4x, anchorY]);
    textbox_emaType2Label5.setPos([checkBox5x, anchorY]);
    textbox_emaType2Label6.setPos([checkBox6x, anchorY]);
    psychoJS.experiment.addData('emaType2.started', globalClock.getTime());
    emaType2MaxDuration = null
    // keep track of which components have finished
    emaType2Components = [];
    emaType2Components.push(textbox_emaType2);
    emaType2Components.push(slider_emaType2);
    emaType2Components.push(polygon_submitbuttonType2);
    emaType2Components.push(textbox_submitbuttonType2);
    emaType2Components.push(mouse_type2);
    emaType2Components.push(textbox_emaType2Box1);
    emaType2Components.push(textbox_emaType2Box2);
    emaType2Components.push(textbox_emaType2Box3);
    emaType2Components.push(textbox_emaType2Box4);
    emaType2Components.push(textbox_emaType2Box5);
    emaType2Components.push(textbox_emaType2Box6);
    emaType2Components.push(textbox_emaType2Label1);
    emaType2Components.push(textbox_emaType2Label2);
    emaType2Components.push(textbox_emaType2Label3);
    emaType2Components.push(textbox_emaType2Label4);
    emaType2Components.push(textbox_emaType2Label5);
    emaType2Components.push(textbox_emaType2Label6);
    
    emaType2Components.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function emaType2RoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'emaType2' ---
    // get current time
    t = emaType2Clock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    // Hovereffect for submitbutton
    if ((! mobile_device)) {
        if (textbox_submitbuttonType2.contains(mouse_type2)) {
            submitbutton_opacity = opacity2;
        } else {
            submitbutton_opacity = opacity1;
        }
    }
    
    // submitbutton display condition
    ratingDone = slider_emaType2.getRating();
    if ((ratingDone !== undefined)) {
        ratingGiven = true;
    }
    
    // Check if submitbutton was pressed and end routine if true
    if ((ratingGiven && polygon_submitbuttonType2.contains(mouse_type2))) {
        buttonPressed = mouse_type2.getPressed()[0];
        if ((buttonPressed === 1)) {
            continueRoutine = false; // native PsychoJS var
        }
    }
    
    
    // *textbox_emaType2* updates
    if (t >= 0.0 && textbox_emaType2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      textbox_emaType2.tStart = t;  // (not accounting for frame time here)
      textbox_emaType2.frameNStart = frameN;  // exact frame index
      
      textbox_emaType2.setAutoDraw(true);
    }
    
    
    // if textbox_emaType2 is active this frame...
    if (textbox_emaType2.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *slider_emaType2* updates
    if (t >= 0.0 && slider_emaType2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      slider_emaType2.tStart = t;  // (not accounting for frame time here)
      slider_emaType2.frameNStart = frameN;  // exact frame index
      
      slider_emaType2.setAutoDraw(true);
    }
    
    
    // if slider_emaType2 is active this frame...
    if (slider_emaType2.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *polygon_submitbuttonType2* updates
    if ((ratingGiven) && polygon_submitbuttonType2.status === PsychoJS.Status.NOT_STARTED) {
      // update params
      polygon_submitbuttonType2.setOpacity(submitbutton_opacity, false);
      // keep track of start time/frame for later
      polygon_submitbuttonType2.tStart = t;  // (not accounting for frame time here)
      polygon_submitbuttonType2.frameNStart = frameN;  // exact frame index
      
      polygon_submitbuttonType2.setAutoDraw(true);
    }
    
    
    // if polygon_submitbuttonType2 is active this frame...
    if (polygon_submitbuttonType2.status === PsychoJS.Status.STARTED) {
      // update params
      polygon_submitbuttonType2.setOpacity(submitbutton_opacity, false);
    }
    
    
    // *textbox_submitbuttonType2* updates
    if ((ratingGiven) && textbox_submitbuttonType2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      textbox_submitbuttonType2.tStart = t;  // (not accounting for frame time here)
      textbox_submitbuttonType2.frameNStart = frameN;  // exact frame index
      
      textbox_submitbuttonType2.setAutoDraw(true);
    }
    
    
    // if textbox_submitbuttonType2 is active this frame...
    if (textbox_submitbuttonType2.status === PsychoJS.Status.STARTED) {
    }
    
    // *mouse_type2* updates
    if (t >= 0.0 && mouse_type2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      mouse_type2.tStart = t;  // (not accounting for frame time here)
      mouse_type2.frameNStart = frameN;  // exact frame index
      
      mouse_type2.status = PsychoJS.Status.STARTED;
      mouse_type2.mouseClock.reset();
      prevButtonState = mouse_type2.getPressed();  // if button is down already this ISN'T a new click
    }
    
    // if mouse_type2 is active this frame...
    if (mouse_type2.status === PsychoJS.Status.STARTED) {
      _mouseButtons = mouse_type2.getPressed();
      if (!_mouseButtons.every( (e,i,) => (e == prevButtonState[i]) )) { // button state changed?
        prevButtonState = _mouseButtons;
        if (_mouseButtons.reduce( (e, acc) => (e+acc) ) > 0) { // state changed to a new click
          _mouseXYs = mouse_type2.getPos();
          mouse_type2.x.push(_mouseXYs[0]);
          mouse_type2.y.push(_mouseXYs[1]);
          mouse_type2.leftButton.push(_mouseButtons[0]);
          mouse_type2.midButton.push(_mouseButtons[1]);
          mouse_type2.rightButton.push(_mouseButtons[2]);
          mouse_type2.time.push(mouse_type2.mouseClock.getTime());
        }
      }
    }
    
    // *textbox_emaType2Box1* updates
    if (t >= 0.0 && textbox_emaType2Box1.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      textbox_emaType2Box1.tStart = t;  // (not accounting for frame time here)
      textbox_emaType2Box1.frameNStart = frameN;  // exact frame index
      
      textbox_emaType2Box1.setAutoDraw(true);
    }
    
    
    // if textbox_emaType2Box1 is active this frame...
    if (textbox_emaType2Box1.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *textbox_emaType2Box2* updates
    if (t >= 0.0 && textbox_emaType2Box2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      textbox_emaType2Box2.tStart = t;  // (not accounting for frame time here)
      textbox_emaType2Box2.frameNStart = frameN;  // exact frame index
      
      textbox_emaType2Box2.setAutoDraw(true);
    }
    
    
    // if textbox_emaType2Box2 is active this frame...
    if (textbox_emaType2Box2.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *textbox_emaType2Box3* updates
    if (t >= 0.0 && textbox_emaType2Box3.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      textbox_emaType2Box3.tStart = t;  // (not accounting for frame time here)
      textbox_emaType2Box3.frameNStart = frameN;  // exact frame index
      
      textbox_emaType2Box3.setAutoDraw(true);
    }
    
    
    // if textbox_emaType2Box3 is active this frame...
    if (textbox_emaType2Box3.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *textbox_emaType2Box4* updates
    if (t >= 0.0 && textbox_emaType2Box4.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      textbox_emaType2Box4.tStart = t;  // (not accounting for frame time here)
      textbox_emaType2Box4.frameNStart = frameN;  // exact frame index
      
      textbox_emaType2Box4.setAutoDraw(true);
    }
    
    
    // if textbox_emaType2Box4 is active this frame...
    if (textbox_emaType2Box4.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *textbox_emaType2Box5* updates
    if (t >= 0.0 && textbox_emaType2Box5.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      textbox_emaType2Box5.tStart = t;  // (not accounting for frame time here)
      textbox_emaType2Box5.frameNStart = frameN;  // exact frame index
      
      textbox_emaType2Box5.setAutoDraw(true);
    }
    
    
    // if textbox_emaType2Box5 is active this frame...
    if (textbox_emaType2Box5.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *textbox_emaType2Box6* updates
    if (t >= 0.0 && textbox_emaType2Box6.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      textbox_emaType2Box6.tStart = t;  // (not accounting for frame time here)
      textbox_emaType2Box6.frameNStart = frameN;  // exact frame index
      
      textbox_emaType2Box6.setAutoDraw(true);
    }
    
    
    // if textbox_emaType2Box6 is active this frame...
    if (textbox_emaType2Box6.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *textbox_emaType2Label1* updates
    if (t >= 0.0 && textbox_emaType2Label1.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      textbox_emaType2Label1.tStart = t;  // (not accounting for frame time here)
      textbox_emaType2Label1.frameNStart = frameN;  // exact frame index
      
      textbox_emaType2Label1.setAutoDraw(true);
    }
    
    
    // if textbox_emaType2Label1 is active this frame...
    if (textbox_emaType2Label1.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *textbox_emaType2Label2* updates
    if (t >= 0.0 && textbox_emaType2Label2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      textbox_emaType2Label2.tStart = t;  // (not accounting for frame time here)
      textbox_emaType2Label2.frameNStart = frameN;  // exact frame index
      
      textbox_emaType2Label2.setAutoDraw(true);
    }
    
    
    // if textbox_emaType2Label2 is active this frame...
    if (textbox_emaType2Label2.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *textbox_emaType2Label3* updates
    if (t >= 0.0 && textbox_emaType2Label3.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      textbox_emaType2Label3.tStart = t;  // (not accounting for frame time here)
      textbox_emaType2Label3.frameNStart = frameN;  // exact frame index
      
      textbox_emaType2Label3.setAutoDraw(true);
    }
    
    
    // if textbox_emaType2Label3 is active this frame...
    if (textbox_emaType2Label3.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *textbox_emaType2Label4* updates
    if (t >= 0.0 && textbox_emaType2Label4.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      textbox_emaType2Label4.tStart = t;  // (not accounting for frame time here)
      textbox_emaType2Label4.frameNStart = frameN;  // exact frame index
      
      textbox_emaType2Label4.setAutoDraw(true);
    }
    
    
    // if textbox_emaType2Label4 is active this frame...
    if (textbox_emaType2Label4.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *textbox_emaType2Label5* updates
    if (t >= 0.0 && textbox_emaType2Label5.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      textbox_emaType2Label5.tStart = t;  // (not accounting for frame time here)
      textbox_emaType2Label5.frameNStart = frameN;  // exact frame index
      
      textbox_emaType2Label5.setAutoDraw(true);
    }
    
    
    // if textbox_emaType2Label5 is active this frame...
    if (textbox_emaType2Label5.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *textbox_emaType2Label6* updates
    if (t >= 0.0 && textbox_emaType2Label6.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      textbox_emaType2Label6.tStart = t;  // (not accounting for frame time here)
      textbox_emaType2Label6.frameNStart = frameN;  // exact frame index
      
      textbox_emaType2Label6.setAutoDraw(true);
    }
    
    
    // if textbox_emaType2Label6 is active this frame...
    if (textbox_emaType2Label6.status === PsychoJS.Status.STARTED) {
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    emaType2Components.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function emaType2RoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'emaType2' ---
    emaType2Components.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('emaType2.stopped', globalClock.getTime());
    // save result for eval if next question shall skip
    emaResponse = slider_emaType2.getRating();
    
    ratingGiven = false;
    
    psychoJS.experiment.addData('slider_emaType2.response', slider_emaType2.getRating());
    psychoJS.experiment.addData('slider_emaType2.rt', slider_emaType2.getRT());
    // store data for psychoJS.experiment (ExperimentHandler)
    psychoJS.experiment.addData('mouse_type2.x', mouse_type2.x);
    psychoJS.experiment.addData('mouse_type2.y', mouse_type2.y);
    psychoJS.experiment.addData('mouse_type2.leftButton', mouse_type2.leftButton);
    psychoJS.experiment.addData('mouse_type2.midButton', mouse_type2.midButton);
    psychoJS.experiment.addData('mouse_type2.rightButton', mouse_type2.rightButton);
    psychoJS.experiment.addData('mouse_type2.time', mouse_type2.time);
    
    // the Routine "emaType2" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var emaType3MaxDurationReached;
var emaType3MaxDuration;
var emaType3Components;
function emaType3RoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'emaType3' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    emaType3Clock.reset();
    routineTimer.reset();
    emaType3MaxDurationReached = false;
    // update component parameters for each repeat
    // Run 'Begin Routine' code from code_emaType3
    // set anchortext according to language
    if ((languageChoice === "de")) {
        emaLabel1 = "Ja";
        emaLabel2 = "Nein";
    } else {
        emaLabel1 = "Yes";
        emaLabel2 = "No";
    }
    
    // compute checbox positions
    boxCount = 2;
    gaps = (boxCount - 1); // amount of gaps between boxes
    dist = (type3sliderW / gaps); // distance between boxes
    checkBox1x = ((- type3sliderW) / 2);
    checkBox2x = (((- type3sliderW) / 2) + dist);
    
    textbox_emaType3.setText(emaQuestion);
    slider_emaType3.reset()
    textbox_submitbuttonType3.setText(submitbutton_text);
    // setup some python lists for storing info about the mouse_type3
    // current position of the mouse:
    mouse_type3.x = [];
    mouse_type3.y = [];
    mouse_type3.leftButton = [];
    mouse_type3.midButton = [];
    mouse_type3.rightButton = [];
    mouse_type3.time = [];
    gotValidClick = false; // until a click is received
    textbox_emaType3Box1.setPos([checkBox1x, sliderY]);
    textbox_emaType3Box2.setPos([checkBox2x, sliderY]);
    textbox_emaType3Label1.setPos([checkBox1x, anchorY]);
    textbox_emaType3Label1.setText(emaLabel1);
    textbox_emaType3Label2.setPos([checkBox2x, anchorY]);
    textbox_emaType3Label2.setText(emaLabel2);
    psychoJS.experiment.addData('emaType3.started', globalClock.getTime());
    emaType3MaxDuration = null
    // keep track of which components have finished
    emaType3Components = [];
    emaType3Components.push(textbox_emaType3);
    emaType3Components.push(slider_emaType3);
    emaType3Components.push(polygon_submitbuttonType3);
    emaType3Components.push(textbox_submitbuttonType3);
    emaType3Components.push(mouse_type3);
    emaType3Components.push(textbox_emaType3Box1);
    emaType3Components.push(textbox_emaType3Box2);
    emaType3Components.push(textbox_emaType3Label1);
    emaType3Components.push(textbox_emaType3Label2);
    
    emaType3Components.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function emaType3RoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'emaType3' ---
    // get current time
    t = emaType3Clock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    // Hovereffect for submitbutton
    if ((! mobile_device)) {
        if (textbox_submitbuttonType3.contains(mouse_type3)) {
            submitbutton_opacity = opacity2;
        } else {
            submitbutton_opacity = opacity1;
        }
    }
    
    // submitbutton display condition
    ratingDone = slider_emaType3.getRating();
    if ((ratingDone !== undefined)) {
        ratingGiven = true;
    }
    
    // Check if submitbutton was pressed and end routine if true
    if ((ratingGiven && polygon_submitbuttonType3.contains(mouse_type3))) {
        buttonPressed = mouse_type3.getPressed()[0];
        if ((buttonPressed === 1)) {
            continueRoutine = false; // native PsychoJS var
        }
    }
    
    
    // *textbox_emaType3* updates
    if (t >= 0.0 && textbox_emaType3.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      textbox_emaType3.tStart = t;  // (not accounting for frame time here)
      textbox_emaType3.frameNStart = frameN;  // exact frame index
      
      textbox_emaType3.setAutoDraw(true);
    }
    
    
    // if textbox_emaType3 is active this frame...
    if (textbox_emaType3.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *slider_emaType3* updates
    if (t >= 0.0 && slider_emaType3.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      slider_emaType3.tStart = t;  // (not accounting for frame time here)
      slider_emaType3.frameNStart = frameN;  // exact frame index
      
      slider_emaType3.setAutoDraw(true);
    }
    
    
    // if slider_emaType3 is active this frame...
    if (slider_emaType3.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *polygon_submitbuttonType3* updates
    if ((ratingGiven) && polygon_submitbuttonType3.status === PsychoJS.Status.NOT_STARTED) {
      // update params
      polygon_submitbuttonType3.setOpacity(submitbutton_opacity, false);
      // keep track of start time/frame for later
      polygon_submitbuttonType3.tStart = t;  // (not accounting for frame time here)
      polygon_submitbuttonType3.frameNStart = frameN;  // exact frame index
      
      polygon_submitbuttonType3.setAutoDraw(true);
    }
    
    
    // if polygon_submitbuttonType3 is active this frame...
    if (polygon_submitbuttonType3.status === PsychoJS.Status.STARTED) {
      // update params
      polygon_submitbuttonType3.setOpacity(submitbutton_opacity, false);
    }
    
    
    // *textbox_submitbuttonType3* updates
    if ((ratingGiven) && textbox_submitbuttonType3.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      textbox_submitbuttonType3.tStart = t;  // (not accounting for frame time here)
      textbox_submitbuttonType3.frameNStart = frameN;  // exact frame index
      
      textbox_submitbuttonType3.setAutoDraw(true);
    }
    
    
    // if textbox_submitbuttonType3 is active this frame...
    if (textbox_submitbuttonType3.status === PsychoJS.Status.STARTED) {
    }
    
    // *mouse_type3* updates
    if (t >= 0.0 && mouse_type3.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      mouse_type3.tStart = t;  // (not accounting for frame time here)
      mouse_type3.frameNStart = frameN;  // exact frame index
      
      mouse_type3.status = PsychoJS.Status.STARTED;
      mouse_type3.mouseClock.reset();
      prevButtonState = mouse_type3.getPressed();  // if button is down already this ISN'T a new click
    }
    
    // if mouse_type3 is active this frame...
    if (mouse_type3.status === PsychoJS.Status.STARTED) {
      _mouseButtons = mouse_type3.getPressed();
      if (!_mouseButtons.every( (e,i,) => (e == prevButtonState[i]) )) { // button state changed?
        prevButtonState = _mouseButtons;
        if (_mouseButtons.reduce( (e, acc) => (e+acc) ) > 0) { // state changed to a new click
          _mouseXYs = mouse_type3.getPos();
          mouse_type3.x.push(_mouseXYs[0]);
          mouse_type3.y.push(_mouseXYs[1]);
          mouse_type3.leftButton.push(_mouseButtons[0]);
          mouse_type3.midButton.push(_mouseButtons[1]);
          mouse_type3.rightButton.push(_mouseButtons[2]);
          mouse_type3.time.push(mouse_type3.mouseClock.getTime());
        }
      }
    }
    
    // *textbox_emaType3Box1* updates
    if (t >= 0.0 && textbox_emaType3Box1.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      textbox_emaType3Box1.tStart = t;  // (not accounting for frame time here)
      textbox_emaType3Box1.frameNStart = frameN;  // exact frame index
      
      textbox_emaType3Box1.setAutoDraw(true);
    }
    
    
    // if textbox_emaType3Box1 is active this frame...
    if (textbox_emaType3Box1.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *textbox_emaType3Box2* updates
    if (t >= 0.0 && textbox_emaType3Box2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      textbox_emaType3Box2.tStart = t;  // (not accounting for frame time here)
      textbox_emaType3Box2.frameNStart = frameN;  // exact frame index
      
      textbox_emaType3Box2.setAutoDraw(true);
    }
    
    
    // if textbox_emaType3Box2 is active this frame...
    if (textbox_emaType3Box2.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *textbox_emaType3Label1* updates
    if (t >= 0.0 && textbox_emaType3Label1.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      textbox_emaType3Label1.tStart = t;  // (not accounting for frame time here)
      textbox_emaType3Label1.frameNStart = frameN;  // exact frame index
      
      textbox_emaType3Label1.setAutoDraw(true);
    }
    
    
    // if textbox_emaType3Label1 is active this frame...
    if (textbox_emaType3Label1.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *textbox_emaType3Label2* updates
    if (t >= 0.0 && textbox_emaType3Label2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      textbox_emaType3Label2.tStart = t;  // (not accounting for frame time here)
      textbox_emaType3Label2.frameNStart = frameN;  // exact frame index
      
      textbox_emaType3Label2.setAutoDraw(true);
    }
    
    
    // if textbox_emaType3Label2 is active this frame...
    if (textbox_emaType3Label2.status === PsychoJS.Status.STARTED) {
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    emaType3Components.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function emaType3RoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'emaType3' ---
    emaType3Components.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('emaType3.stopped', globalClock.getTime());
    // save result for eval if next question shall skip
    emaResponse = slider_emaType3.getRating();
    
    ratingGiven = false;
    
    psychoJS.experiment.addData('slider_emaType3.response', slider_emaType3.getRating());
    psychoJS.experiment.addData('slider_emaType3.rt', slider_emaType3.getRT());
    // store data for psychoJS.experiment (ExperimentHandler)
    psychoJS.experiment.addData('mouse_type3.x', mouse_type3.x);
    psychoJS.experiment.addData('mouse_type3.y', mouse_type3.y);
    psychoJS.experiment.addData('mouse_type3.leftButton', mouse_type3.leftButton);
    psychoJS.experiment.addData('mouse_type3.midButton', mouse_type3.midButton);
    psychoJS.experiment.addData('mouse_type3.rightButton', mouse_type3.rightButton);
    psychoJS.experiment.addData('mouse_type3.time', mouse_type3.time);
    
    // the Routine "emaType3" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var emaType4MaxDurationReached;
var emaType4MaxDuration;
var emaType4Components;
function emaType4RoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'emaType4' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    emaType4Clock.reset();
    routineTimer.reset();
    emaType4MaxDurationReached = false;
    // update component parameters for each repeat
    // set anchortext according to language
    if ((languageChoice === "de")) {
        emaLabel1 = "sehr schlecht";
        emaLabel2 = "sehr gut";
    } else {
        emaLabel1 = "very poor";
        emaLabel2 = "very good";
    }
    
    textbox_emaType4.setText(emaQuestion);
    slider_emaType4.reset()
    textbox_emaType4LeftAnchor.setText(emaLabel1);
    textbox_emaType4RightAnchor.setText(emaLabel2);
    textbox_submitbuttonType4.setText(submitbutton_text);
    // setup some python lists for storing info about the mouse_type4
    // current position of the mouse:
    mouse_type4.x = [];
    mouse_type4.y = [];
    mouse_type4.leftButton = [];
    mouse_type4.midButton = [];
    mouse_type4.rightButton = [];
    mouse_type4.time = [];
    gotValidClick = false; // until a click is received
    psychoJS.experiment.addData('emaType4.started', globalClock.getTime());
    emaType4MaxDuration = null
    // keep track of which components have finished
    emaType4Components = [];
    emaType4Components.push(textbox_emaType4);
    emaType4Components.push(slider_emaType4);
    emaType4Components.push(textbox_emaType4LeftAnchor);
    emaType4Components.push(textbox_emaType4RightAnchor);
    emaType4Components.push(polygon_submitbuttonType4);
    emaType4Components.push(textbox_submitbuttonType4);
    emaType4Components.push(mouse_type4);
    
    emaType4Components.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function emaType4RoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'emaType4' ---
    // get current time
    t = emaType4Clock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    // Hovereffect for submitbutton
    if ((! mobile_device)) {
        if (textbox_submitbuttonType4.contains(mouse_type4)) {
            submitbutton_opacity = opacity2;
        } else {
            submitbutton_opacity = opacity1;
        }
    }
    
    // submitbutton display condition
    ratingDone = slider_emaType4.getRating();
    if ((ratingDone !== undefined)) {
        ratingGiven = true;
    }
    
    // Check if submitbutton was pressed and end routine if true
    if ((ratingGiven && polygon_submitbuttonType4.contains(mouse_type4))) {
        buttonPressed = mouse_type4.getPressed()[0];
        if ((buttonPressed === 1)) {
            continueRoutine = false; // native PsychoJS var
        }
    }
    
    
    // *textbox_emaType4* updates
    if (t >= 0.0 && textbox_emaType4.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      textbox_emaType4.tStart = t;  // (not accounting for frame time here)
      textbox_emaType4.frameNStart = frameN;  // exact frame index
      
      textbox_emaType4.setAutoDraw(true);
    }
    
    
    // if textbox_emaType4 is active this frame...
    if (textbox_emaType4.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *slider_emaType4* updates
    if (t >= 0.0 && slider_emaType4.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      slider_emaType4.tStart = t;  // (not accounting for frame time here)
      slider_emaType4.frameNStart = frameN;  // exact frame index
      
      slider_emaType4.setAutoDraw(true);
    }
    
    
    // if slider_emaType4 is active this frame...
    if (slider_emaType4.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *textbox_emaType4LeftAnchor* updates
    if (t >= 0.0 && textbox_emaType4LeftAnchor.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      textbox_emaType4LeftAnchor.tStart = t;  // (not accounting for frame time here)
      textbox_emaType4LeftAnchor.frameNStart = frameN;  // exact frame index
      
      textbox_emaType4LeftAnchor.setAutoDraw(true);
    }
    
    
    // if textbox_emaType4LeftAnchor is active this frame...
    if (textbox_emaType4LeftAnchor.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *textbox_emaType4RightAnchor* updates
    if (t >= 0.0 && textbox_emaType4RightAnchor.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      textbox_emaType4RightAnchor.tStart = t;  // (not accounting for frame time here)
      textbox_emaType4RightAnchor.frameNStart = frameN;  // exact frame index
      
      textbox_emaType4RightAnchor.setAutoDraw(true);
    }
    
    
    // if textbox_emaType4RightAnchor is active this frame...
    if (textbox_emaType4RightAnchor.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *polygon_submitbuttonType4* updates
    if ((ratingGiven) && polygon_submitbuttonType4.status === PsychoJS.Status.NOT_STARTED) {
      // update params
      polygon_submitbuttonType4.setOpacity(submitbutton_opacity, false);
      // keep track of start time/frame for later
      polygon_submitbuttonType4.tStart = t;  // (not accounting for frame time here)
      polygon_submitbuttonType4.frameNStart = frameN;  // exact frame index
      
      polygon_submitbuttonType4.setAutoDraw(true);
    }
    
    
    // if polygon_submitbuttonType4 is active this frame...
    if (polygon_submitbuttonType4.status === PsychoJS.Status.STARTED) {
      // update params
      polygon_submitbuttonType4.setOpacity(submitbutton_opacity, false);
    }
    
    
    // *textbox_submitbuttonType4* updates
    if ((ratingGiven) && textbox_submitbuttonType4.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      textbox_submitbuttonType4.tStart = t;  // (not accounting for frame time here)
      textbox_submitbuttonType4.frameNStart = frameN;  // exact frame index
      
      textbox_submitbuttonType4.setAutoDraw(true);
    }
    
    
    // if textbox_submitbuttonType4 is active this frame...
    if (textbox_submitbuttonType4.status === PsychoJS.Status.STARTED) {
    }
    
    // *mouse_type4* updates
    if (t >= 0.0 && mouse_type4.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      mouse_type4.tStart = t;  // (not accounting for frame time here)
      mouse_type4.frameNStart = frameN;  // exact frame index
      
      mouse_type4.status = PsychoJS.Status.STARTED;
      mouse_type4.mouseClock.reset();
      prevButtonState = mouse_type4.getPressed();  // if button is down already this ISN'T a new click
    }
    
    // if mouse_type4 is active this frame...
    if (mouse_type4.status === PsychoJS.Status.STARTED) {
      _mouseButtons = mouse_type4.getPressed();
      if (!_mouseButtons.every( (e,i,) => (e == prevButtonState[i]) )) { // button state changed?
        prevButtonState = _mouseButtons;
        if (_mouseButtons.reduce( (e, acc) => (e+acc) ) > 0) { // state changed to a new click
          _mouseXYs = mouse_type4.getPos();
          mouse_type4.x.push(_mouseXYs[0]);
          mouse_type4.y.push(_mouseXYs[1]);
          mouse_type4.leftButton.push(_mouseButtons[0]);
          mouse_type4.midButton.push(_mouseButtons[1]);
          mouse_type4.rightButton.push(_mouseButtons[2]);
          mouse_type4.time.push(mouse_type4.mouseClock.getTime());
        }
      }
    }
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    emaType4Components.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function emaType4RoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'emaType4' ---
    emaType4Components.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('emaType4.stopped', globalClock.getTime());
    // save result for eval if next question shall skip
    emaResponse = slider_emaType4.getRating();
    
    ratingGiven = false;
    
    psychoJS.experiment.addData('slider_emaType4.response', slider_emaType4.getRating());
    psychoJS.experiment.addData('slider_emaType4.rt', slider_emaType4.getRT());
    // store data for psychoJS.experiment (ExperimentHandler)
    psychoJS.experiment.addData('mouse_type4.x', mouse_type4.x);
    psychoJS.experiment.addData('mouse_type4.y', mouse_type4.y);
    psychoJS.experiment.addData('mouse_type4.leftButton', mouse_type4.leftButton);
    psychoJS.experiment.addData('mouse_type4.midButton', mouse_type4.midButton);
    psychoJS.experiment.addData('mouse_type4.rightButton', mouse_type4.rightButton);
    psychoJS.experiment.addData('mouse_type4.time', mouse_type4.time);
    
    // the Routine "emaType4" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var emaSkipperMaxDurationReached;
var expectation;
var emaSkipperMaxDuration;
var emaSkipperComponents;
function emaSkipperRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'emaSkipper' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    emaSkipperClock.reset();
    routineTimer.reset();
    emaSkipperMaxDurationReached = false;
    // update component parameters for each repeat
    psychoJS.experiment.addData("VAS_response", emaResponse);
    // handle condition for skipping next question
    expectation = question_expectation;
    console.log(emaResponse);
    console.log(expectation);
    
    if ((expectation === [(- 1)])) {
        emaSkipNext = false;
        console.log("emaSkipNext = False");
    } else {
        // TODO: implement tests to detect skip condition
        console.log("emaSkipNext = maybe");
    }
    
    psychoJS.experiment.addData('emaSkipper.started', globalClock.getTime());
    emaSkipperMaxDuration = null
    // keep track of which components have finished
    emaSkipperComponents = [];
    
    emaSkipperComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function emaSkipperRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'emaSkipper' ---
    // get current time
    t = emaSkipperClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    emaSkipperComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function emaSkipperRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'emaSkipper' ---
    emaSkipperComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('emaSkipper.stopped', globalClock.getTime());
    // the Routine "emaSkipper" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var generalLoaderLoopMaxDurationReached;
var generalLoaderLoopMaxDuration;
var generalLoaderLoopComponents;
function generalLoaderLoopRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'generalLoaderLoop' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    generalLoaderLoopClock.reset();
    routineTimer.reset();
    generalLoaderLoopMaxDurationReached = false;
    // update component parameters for each repeat
    // fill lists with all images/excel sheets
    scenes_list.push(scenes);
    notepadImage_list.push(notepads);
    scoreboardImage_list.push(scoreboards);
    syringeTypeSheet_list.push(syringeTypeSheet);
    stimulusType_list.push(myStimulusType);
    psychoJS.experiment.addData('generalLoaderLoop.started', globalClock.getTime());
    generalLoaderLoopMaxDuration = null
    // keep track of which components have finished
    generalLoaderLoopComponents = [];
    
    generalLoaderLoopComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function generalLoaderLoopRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'generalLoaderLoop' ---
    // get current time
    t = generalLoaderLoopClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    generalLoaderLoopComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function generalLoaderLoopRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'generalLoaderLoop' ---
    generalLoaderLoopComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('generalLoaderLoop.stopped', globalClock.getTime());
    // the Routine "generalLoaderLoop" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var generalLoaderMaxDurationReached;
var currentNotepadImage;
var currentScoreboardImage;
var currentSyringeTypeSheetPath;
var currentStimulusType;
var generalLoaderMaxDuration;
var generalLoaderComponents;
function generalLoaderRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'generalLoader' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    generalLoaderClock.reset();
    routineTimer.reset();
    generalLoaderMaxDurationReached = false;
    // update component parameters for each repeat
    //choose current images/sheets for scene setup based on your current level
    currentNotepadImage = notepadImage_list[(level_n - 1)].toString();
    currentScoreboardImage = scoreboardImage_list[(level_n - 1)].toString();
    currentSyringeTypeSheetPath = syringeTypeSheet_list[(level_n - 1)].toString();
    currentStimulusType = stimulusType_list[(level_n - 1)].toString();
    psychoJS.experiment.addData('generalLoader.started', globalClock.getTime());
    generalLoaderMaxDuration = null
    // keep track of which components have finished
    generalLoaderComponents = [];
    
    generalLoaderComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function generalLoaderRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'generalLoader' ---
    // get current time
    t = generalLoaderClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    generalLoaderComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function generalLoaderRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'generalLoader' ---
    generalLoaderComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('generalLoader.stopped', globalClock.getTime());
    // the Routine "generalLoader" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var syringeLoaderLoopMaxDurationReached;
var syringeLoaderLoopMaxDuration;
var syringeLoaderLoopComponents;
function syringeLoaderLoopRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'syringeLoaderLoop' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    syringeLoaderLoopClock.reset();
    routineTimer.reset();
    syringeLoaderLoopMaxDurationReached = false;
    // update component parameters for each repeat
    //fill lists with images for empty/full syringes, and the matched syringe colors
    if(currentStimulusType === "pathogen"){
        emptySyringes_list.push(syringeEmpty);
        fullSyringes_list.push(syringeFull);
        syringeColor_list.push(syringeColor);
        }
    else{
        planet_list.push(planets);
        planetColor_list.push(planetColor);
        }
    
    psychoJS.experiment.addData('syringeLoaderLoop.started', globalClock.getTime());
    syringeLoaderLoopMaxDuration = null
    // keep track of which components have finished
    syringeLoaderLoopComponents = [];
    
    syringeLoaderLoopComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function syringeLoaderLoopRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'syringeLoaderLoop' ---
    // get current time
    t = syringeLoaderLoopClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    syringeLoaderLoopComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function syringeLoaderLoopRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'syringeLoaderLoop' ---
    syringeLoaderLoopComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('syringeLoaderLoop.stopped', globalClock.getTime());
    // the Routine "syringeLoaderLoop" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var syringeLoaderMaxDurationReached;
var nSyringes;
var leftSyringeIndex;
var rightSyringeIndex;
var leftFullSyringeImage;
var rightFullSyringeImage;
var leftEmptySyringeImage;
var rightEmptySyringeImage;
var leftSyringeColor;
var rightSyringeColor;
var syringeLoaderMaxDuration;
var syringeLoaderComponents;
function syringeLoaderRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'syringeLoader' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    syringeLoaderClock.reset();
    routineTimer.reset();
    syringeLoaderMaxDurationReached = false;
    // update component parameters for each repeat
    //get number of syringes for your current level
    if(currentStimulusType === 'pathogen'){
        
        nSyringes = emptySyringes_list.length;
    /*
        //randomly choose left and right syringe
        leftSyringeIndex = Number.parseInt(Math.random() * (nSyringes - 0) + 0);
        rightSyringeIndex = Number.parseInt(Math.random() * (nSyringes - 0) + 0);
        count = 0; //tracker to avoid getting stuck in while loop
        //when left and right syringe are the same
        while (((leftSyringeIndex === rightSyringeIndex) && (count <= 100))) { 
            rightSyringeIndex = Number.parseInt(Math.random() * (nSyringes - 0) + 0); //choose a new syringe for the right side
            count = (count + 1);
        }
    */
    
        let syringeType = ((session_n - 1) % 6);
        
        let left_syringeIndex = (syringeType * 2);
        let right_syringeIndex = (syringeType * 2 );
        
        if (Math.random() < 0.5) {
            left_syringeIndex += 1;
    } else {
            right_syringeIndex += 1;
    }
        
        leftSyringeIndex = left_syringeIndex % nSyringes;
        rightSyringeIndex = right_syringeIndex % nSyringes;
        
        //set all image paths
        leftFullSyringeImage = fullSyringes_list[leftSyringeIndex].toString();
        rightFullSyringeImage = fullSyringes_list[rightSyringeIndex].toString();
        leftEmptySyringeImage = emptySyringes_list[leftSyringeIndex].toString();
        rightEmptySyringeImage = emptySyringes_list[rightSyringeIndex].toString();
        leftSyringeColor = syringeColor_list[leftSyringeIndex].toString();
        rightSyringeColor = syringeColor_list[rightSyringeIndex].toString();
    
        console.log("SYRINGES IN THIS BLOCK:", emptySyringes_list);
        console.log("SESSION:", session_n, " | in block level:", (syringeType + 1));
        console.log("choosing syringes:", (leftSyringeIndex + 1), "and", (rightSyringeIndex + 1));
    }
    
    else{
        nPlanets = planet_list.length;
        /*
        //randomly choose left and right planet
        leftPlanetIndex = Number.parseInt(Math.random() * (nPlanets - 0) + 0);
        rightPlanetIndex = Number.parseInt(Math.random() * (nPlanets - 0) + 0);
        count = 0; //tracker to avoid getting stuck in while loop
        //when left and right planet are the same
         while (((leftPlanetIndex === rightPlanetIndex) && (count <= 100))) { 
            rightPlanetIndex = Number.parseInt(Math.random() * (nPlanets - 0) + 0); //choose a new syringe for the right side
            count = (count + 1);
        }
    */
        // Every 6 levels, the planet type changes (Level 1-6 = Type 1, 7-12 = Type 2, etc.)
        let planetType = ((session_n - 1) % 6);
        
        let leftIndex = (planetType * 2);
        let rightIndex = (planetType * 2 ) + 1;
        
        leftPlanetIndex = leftIndex % nPlanets;
        rightPlanetIndex = rightIndex % nPlanets;
        
        leftFullSyringeImage = planet_list[leftPlanetIndex].toString();
        rightFullSyringeImage = planet_list[rightPlanetIndex].toString();
    
        leftEmptySyringeImage = planet_list[leftPlanetIndex].toString();
        rightEmptySyringeImage = planet_list[rightPlanetIndex].toString();
    
        leftPlanetColor = planetColor_list[leftPlanetIndex].toString();
        rightPlanetColor = planetColor_list[rightPlanetIndex].toString();
        
        
        console.log("PLANETS IN THIS BLOCK:", planet_list);
        console.log("SESSION:", session_n, " | in block level:", (planetType + 1));
        console.log("choosing planets:", (leftPlanetIndex + 1), "and", (rightPlanetIndex + 1));
    }
    
    psychoJS.experiment.addData('syringeLoader.started', globalClock.getTime());
    syringeLoaderMaxDuration = null
    // keep track of which components have finished
    syringeLoaderComponents = [];
    
    syringeLoaderComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function syringeLoaderRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'syringeLoader' ---
    // get current time
    t = syringeLoaderClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    syringeLoaderComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function syringeLoaderRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'syringeLoader' ---
    syringeLoaderComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('syringeLoader.stopped', globalClock.getTime());
    // the Routine "syringeLoader" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var Rules1MaxDurationReached;
var Rules1MaxDuration;
var Rules1Components;
function Rules1RoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'Rules1' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    Rules1Clock.reset();
    routineTimer.reset();
    Rules1MaxDurationReached = false;
    // update component parameters for each repeat
    introductionScreen.setImage(intro1);
    continueTextBlock.setText(continueText);
    // setup some python lists for storing info about the continueClick_1
    continueClick_1.clicked_name = [];
    gotValidClick = false; // until a click is received
    psychoJS.experiment.addData('Rules1.started', globalClock.getTime());
    Rules1MaxDuration = null
    // keep track of which components have finished
    Rules1Components = [];
    Rules1Components.push(introductionScreen);
    Rules1Components.push(continueButton1);
    Rules1Components.push(continueTextBlock);
    Rules1Components.push(continueClick_1);
    
    Rules1Components.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function Rules1RoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'Rules1' ---
    // get current time
    t = Rules1Clock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *introductionScreen* updates
    if (t >= 0.0 && introductionScreen.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      introductionScreen.tStart = t;  // (not accounting for frame time here)
      introductionScreen.frameNStart = frameN;  // exact frame index
      
      introductionScreen.setAutoDraw(true);
    }
    
    
    // if introductionScreen is active this frame...
    if (introductionScreen.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *continueButton1* updates
    if (t >= 0.0 && continueButton1.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      continueButton1.tStart = t;  // (not accounting for frame time here)
      continueButton1.frameNStart = frameN;  // exact frame index
      
      continueButton1.setAutoDraw(true);
    }
    
    
    // if continueButton1 is active this frame...
    if (continueButton1.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *continueTextBlock* updates
    if (t >= 0.0 && continueTextBlock.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      continueTextBlock.tStart = t;  // (not accounting for frame time here)
      continueTextBlock.frameNStart = frameN;  // exact frame index
      
      continueTextBlock.setAutoDraw(true);
    }
    
    
    // if continueTextBlock is active this frame...
    if (continueTextBlock.status === PsychoJS.Status.STARTED) {
    }
    
    // *continueClick_1* updates
    if (t >= 0.0 && continueClick_1.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      continueClick_1.tStart = t;  // (not accounting for frame time here)
      continueClick_1.frameNStart = frameN;  // exact frame index
      
      continueClick_1.status = PsychoJS.Status.STARTED;
      continueClick_1.mouseClock.reset();
      prevButtonState = continueClick_1.getPressed();  // if button is down already this ISN'T a new click
    }
    
    // if continueClick_1 is active this frame...
    if (continueClick_1.status === PsychoJS.Status.STARTED) {
      _mouseButtons = continueClick_1.getPressed();
      if (!_mouseButtons.every( (e,i,) => (e == prevButtonState[i]) )) { // button state changed?
        prevButtonState = _mouseButtons;
        if (_mouseButtons.reduce( (e, acc) => (e+acc) ) > 0) { // state changed to a new click
          // check if the mouse was inside our 'clickable' objects
          gotValidClick = false;
          continueClick_1.clickableObjects = eval(continueButton1)
          ;// make sure the mouse's clickable objects are an array
          if (!Array.isArray(continueClick_1.clickableObjects)) {
              continueClick_1.clickableObjects = [continueClick_1.clickableObjects];
          }
          // iterate through clickable objects and check each
          for (const obj of continueClick_1.clickableObjects) {
              if (obj.contains(continueClick_1)) {
                  gotValidClick = true;
                  continueClick_1.clicked_name.push(obj.name);
              }
          }
          // check if the mouse was inside our 'clickable' objects
          gotValidClick = false;
          continueClick_1.clickableObjects = eval(continueButton1)
          ;// make sure the mouse's clickable objects are an array
          if (!Array.isArray(continueClick_1.clickableObjects)) {
              continueClick_1.clickableObjects = [continueClick_1.clickableObjects];
          }
          // iterate through clickable objects and check each
          for (const obj of continueClick_1.clickableObjects) {
              if (obj.contains(continueClick_1)) {
                  gotValidClick = true;
                  continueClick_1.clicked_name.push(obj.name);
              }
          }
          if (gotValidClick === true) { // end routine on response
            continueRoutine = false;
          }
        }
      }
    }
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    Rules1Components.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function Rules1RoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'Rules1' ---
    Rules1Components.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('Rules1.stopped', globalClock.getTime());
    // store data for psychoJS.experiment (ExperimentHandler)
    // the Routine "Rules1" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var Rules2MaxDurationReached;
var Rules2MaxDuration;
var Rules2Components;
function Rules2RoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'Rules2' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    Rules2Clock.reset();
    routineTimer.reset();
    Rules2MaxDurationReached = false;
    // update component parameters for each repeat
    introductionScreen_2.setImage(intro2);
    continueTextBlock_2.setText(continueText);
    // setup some python lists for storing info about the continueClick_2
    continueClick_2.clicked_name = [];
    gotValidClick = false; // until a click is received
    psychoJS.experiment.addData('Rules2.started', globalClock.getTime());
    Rules2MaxDuration = null
    // keep track of which components have finished
    Rules2Components = [];
    Rules2Components.push(introductionScreen_2);
    Rules2Components.push(continueButton2);
    Rules2Components.push(continueTextBlock_2);
    Rules2Components.push(continueClick_2);
    
    Rules2Components.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function Rules2RoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'Rules2' ---
    // get current time
    t = Rules2Clock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *introductionScreen_2* updates
    if (t >= 0.0 && introductionScreen_2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      introductionScreen_2.tStart = t;  // (not accounting for frame time here)
      introductionScreen_2.frameNStart = frameN;  // exact frame index
      
      introductionScreen_2.setAutoDraw(true);
    }
    
    
    // if introductionScreen_2 is active this frame...
    if (introductionScreen_2.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *continueButton2* updates
    if (t >= 0.0 && continueButton2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      continueButton2.tStart = t;  // (not accounting for frame time here)
      continueButton2.frameNStart = frameN;  // exact frame index
      
      continueButton2.setAutoDraw(true);
    }
    
    
    // if continueButton2 is active this frame...
    if (continueButton2.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *continueTextBlock_2* updates
    if (t >= 0.0 && continueTextBlock_2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      continueTextBlock_2.tStart = t;  // (not accounting for frame time here)
      continueTextBlock_2.frameNStart = frameN;  // exact frame index
      
      continueTextBlock_2.setAutoDraw(true);
    }
    
    
    // if continueTextBlock_2 is active this frame...
    if (continueTextBlock_2.status === PsychoJS.Status.STARTED) {
    }
    
    // *continueClick_2* updates
    if (t >= 0.0 && continueClick_2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      continueClick_2.tStart = t;  // (not accounting for frame time here)
      continueClick_2.frameNStart = frameN;  // exact frame index
      
      continueClick_2.status = PsychoJS.Status.STARTED;
      continueClick_2.mouseClock.reset();
      prevButtonState = continueClick_2.getPressed();  // if button is down already this ISN'T a new click
    }
    
    // if continueClick_2 is active this frame...
    if (continueClick_2.status === PsychoJS.Status.STARTED) {
      _mouseButtons = continueClick_2.getPressed();
      if (!_mouseButtons.every( (e,i,) => (e == prevButtonState[i]) )) { // button state changed?
        prevButtonState = _mouseButtons;
        if (_mouseButtons.reduce( (e, acc) => (e+acc) ) > 0) { // state changed to a new click
          // check if the mouse was inside our 'clickable' objects
          gotValidClick = false;
          continueClick_2.clickableObjects = eval(continueButton2)
          ;// make sure the mouse's clickable objects are an array
          if (!Array.isArray(continueClick_2.clickableObjects)) {
              continueClick_2.clickableObjects = [continueClick_2.clickableObjects];
          }
          // iterate through clickable objects and check each
          for (const obj of continueClick_2.clickableObjects) {
              if (obj.contains(continueClick_2)) {
                  gotValidClick = true;
                  continueClick_2.clicked_name.push(obj.name);
              }
          }
          // check if the mouse was inside our 'clickable' objects
          gotValidClick = false;
          continueClick_2.clickableObjects = eval(continueButton2)
          ;// make sure the mouse's clickable objects are an array
          if (!Array.isArray(continueClick_2.clickableObjects)) {
              continueClick_2.clickableObjects = [continueClick_2.clickableObjects];
          }
          // iterate through clickable objects and check each
          for (const obj of continueClick_2.clickableObjects) {
              if (obj.contains(continueClick_2)) {
                  gotValidClick = true;
                  continueClick_2.clicked_name.push(obj.name);
              }
          }
          if (gotValidClick === true) { // end routine on response
            continueRoutine = false;
          }
        }
      }
    }
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    Rules2Components.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function Rules2RoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'Rules2' ---
    Rules2Components.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('Rules2.stopped', globalClock.getTime());
    // store data for psychoJS.experiment (ExperimentHandler)
    // the Routine "Rules2" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var Rules3MaxDurationReached;
var Rules3MaxDuration;
var Rules3Components;
function Rules3RoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'Rules3' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    Rules3Clock.reset();
    routineTimer.reset();
    Rules3MaxDurationReached = false;
    // update component parameters for each repeat
    introductionScreen_3.setImage(intro3);
    continueTextBlock_3.setText(continueText);
    // setup some python lists for storing info about the continueClick_3
    continueClick_3.clicked_name = [];
    gotValidClick = false; // until a click is received
    psychoJS.experiment.addData('Rules3.started', globalClock.getTime());
    Rules3MaxDuration = null
    // keep track of which components have finished
    Rules3Components = [];
    Rules3Components.push(introductionScreen_3);
    Rules3Components.push(continueButton3);
    Rules3Components.push(continueTextBlock_3);
    Rules3Components.push(continueClick_3);
    
    Rules3Components.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function Rules3RoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'Rules3' ---
    // get current time
    t = Rules3Clock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *introductionScreen_3* updates
    if (t >= 0.0 && introductionScreen_3.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      introductionScreen_3.tStart = t;  // (not accounting for frame time here)
      introductionScreen_3.frameNStart = frameN;  // exact frame index
      
      introductionScreen_3.setAutoDraw(true);
    }
    
    
    // if introductionScreen_3 is active this frame...
    if (introductionScreen_3.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *continueButton3* updates
    if (t >= 0.0 && continueButton3.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      continueButton3.tStart = t;  // (not accounting for frame time here)
      continueButton3.frameNStart = frameN;  // exact frame index
      
      continueButton3.setAutoDraw(true);
    }
    
    
    // if continueButton3 is active this frame...
    if (continueButton3.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *continueTextBlock_3* updates
    if (t >= 0.0 && continueTextBlock_3.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      continueTextBlock_3.tStart = t;  // (not accounting for frame time here)
      continueTextBlock_3.frameNStart = frameN;  // exact frame index
      
      continueTextBlock_3.setAutoDraw(true);
    }
    
    
    // if continueTextBlock_3 is active this frame...
    if (continueTextBlock_3.status === PsychoJS.Status.STARTED) {
    }
    
    // *continueClick_3* updates
    if (t >= 0.0 && continueClick_3.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      continueClick_3.tStart = t;  // (not accounting for frame time here)
      continueClick_3.frameNStart = frameN;  // exact frame index
      
      continueClick_3.status = PsychoJS.Status.STARTED;
      continueClick_3.mouseClock.reset();
      prevButtonState = continueClick_3.getPressed();  // if button is down already this ISN'T a new click
    }
    
    // if continueClick_3 is active this frame...
    if (continueClick_3.status === PsychoJS.Status.STARTED) {
      _mouseButtons = continueClick_3.getPressed();
      if (!_mouseButtons.every( (e,i,) => (e == prevButtonState[i]) )) { // button state changed?
        prevButtonState = _mouseButtons;
        if (_mouseButtons.reduce( (e, acc) => (e+acc) ) > 0) { // state changed to a new click
          // check if the mouse was inside our 'clickable' objects
          gotValidClick = false;
          continueClick_3.clickableObjects = eval(continueButton3)
          ;// make sure the mouse's clickable objects are an array
          if (!Array.isArray(continueClick_3.clickableObjects)) {
              continueClick_3.clickableObjects = [continueClick_3.clickableObjects];
          }
          // iterate through clickable objects and check each
          for (const obj of continueClick_3.clickableObjects) {
              if (obj.contains(continueClick_3)) {
                  gotValidClick = true;
                  continueClick_3.clicked_name.push(obj.name);
              }
          }
          // check if the mouse was inside our 'clickable' objects
          gotValidClick = false;
          continueClick_3.clickableObjects = eval(continueButton3)
          ;// make sure the mouse's clickable objects are an array
          if (!Array.isArray(continueClick_3.clickableObjects)) {
              continueClick_3.clickableObjects = [continueClick_3.clickableObjects];
          }
          // iterate through clickable objects and check each
          for (const obj of continueClick_3.clickableObjects) {
              if (obj.contains(continueClick_3)) {
                  gotValidClick = true;
                  continueClick_3.clicked_name.push(obj.name);
              }
          }
          if (gotValidClick === true) { // end routine on response
            continueRoutine = false;
          }
        }
      }
    }
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    Rules3Components.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function Rules3RoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'Rules3' ---
    Rules3Components.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('Rules3.stopped', globalClock.getTime());
    // store data for psychoJS.experiment (ExperimentHandler)
    // the Routine "Rules3" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var Rules4MaxDurationReached;
var Rules4MaxDuration;
var Rules4Components;
function Rules4RoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'Rules4' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    Rules4Clock.reset();
    routineTimer.reset();
    Rules4MaxDurationReached = false;
    // update component parameters for each repeat
    introductionScreen_4.setImage(intro4);
    continueTextBlock_4.setText(continueText);
    // setup some python lists for storing info about the continueClick_4
    continueClick_4.clicked_name = [];
    gotValidClick = false; // until a click is received
    psychoJS.experiment.addData('Rules4.started', globalClock.getTime());
    Rules4MaxDuration = null
    // keep track of which components have finished
    Rules4Components = [];
    Rules4Components.push(introductionScreen_4);
    Rules4Components.push(continueButton4);
    Rules4Components.push(continueTextBlock_4);
    Rules4Components.push(continueClick_4);
    
    Rules4Components.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function Rules4RoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'Rules4' ---
    // get current time
    t = Rules4Clock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *introductionScreen_4* updates
    if (t >= 0.0 && introductionScreen_4.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      introductionScreen_4.tStart = t;  // (not accounting for frame time here)
      introductionScreen_4.frameNStart = frameN;  // exact frame index
      
      introductionScreen_4.setAutoDraw(true);
    }
    
    
    // if introductionScreen_4 is active this frame...
    if (introductionScreen_4.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *continueButton4* updates
    if (t >= 0.0 && continueButton4.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      continueButton4.tStart = t;  // (not accounting for frame time here)
      continueButton4.frameNStart = frameN;  // exact frame index
      
      continueButton4.setAutoDraw(true);
    }
    
    
    // if continueButton4 is active this frame...
    if (continueButton4.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *continueTextBlock_4* updates
    if (t >= 0.0 && continueTextBlock_4.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      continueTextBlock_4.tStart = t;  // (not accounting for frame time here)
      continueTextBlock_4.frameNStart = frameN;  // exact frame index
      
      continueTextBlock_4.setAutoDraw(true);
    }
    
    
    // if continueTextBlock_4 is active this frame...
    if (continueTextBlock_4.status === PsychoJS.Status.STARTED) {
    }
    
    // *continueClick_4* updates
    if (t >= 0.0 && continueClick_4.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      continueClick_4.tStart = t;  // (not accounting for frame time here)
      continueClick_4.frameNStart = frameN;  // exact frame index
      
      continueClick_4.status = PsychoJS.Status.STARTED;
      continueClick_4.mouseClock.reset();
      prevButtonState = continueClick_4.getPressed();  // if button is down already this ISN'T a new click
    }
    
    // if continueClick_4 is active this frame...
    if (continueClick_4.status === PsychoJS.Status.STARTED) {
      _mouseButtons = continueClick_4.getPressed();
      if (!_mouseButtons.every( (e,i,) => (e == prevButtonState[i]) )) { // button state changed?
        prevButtonState = _mouseButtons;
        if (_mouseButtons.reduce( (e, acc) => (e+acc) ) > 0) { // state changed to a new click
          // check if the mouse was inside our 'clickable' objects
          gotValidClick = false;
          continueClick_4.clickableObjects = eval(continueButton4)
          ;// make sure the mouse's clickable objects are an array
          if (!Array.isArray(continueClick_4.clickableObjects)) {
              continueClick_4.clickableObjects = [continueClick_4.clickableObjects];
          }
          // iterate through clickable objects and check each
          for (const obj of continueClick_4.clickableObjects) {
              if (obj.contains(continueClick_4)) {
                  gotValidClick = true;
                  continueClick_4.clicked_name.push(obj.name);
              }
          }
          // check if the mouse was inside our 'clickable' objects
          gotValidClick = false;
          continueClick_4.clickableObjects = eval(continueButton4)
          ;// make sure the mouse's clickable objects are an array
          if (!Array.isArray(continueClick_4.clickableObjects)) {
              continueClick_4.clickableObjects = [continueClick_4.clickableObjects];
          }
          // iterate through clickable objects and check each
          for (const obj of continueClick_4.clickableObjects) {
              if (obj.contains(continueClick_4)) {
                  gotValidClick = true;
                  continueClick_4.clicked_name.push(obj.name);
              }
          }
          if (gotValidClick === true) { // end routine on response
            continueRoutine = false;
          }
        }
      }
    }
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    Rules4Components.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function Rules4RoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'Rules4' ---
    Rules4Components.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('Rules4.stopped', globalClock.getTime());
    // store data for psychoJS.experiment (ExperimentHandler)
    // the Routine "Rules4" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var Rules5MaxDurationReached;
var Rules5MaxDuration;
var Rules5Components;
function Rules5RoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'Rules5' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    Rules5Clock.reset();
    routineTimer.reset();
    Rules5MaxDurationReached = false;
    // update component parameters for each repeat
    introductionScreen_5.setImage(intro5);
    continueTextBlock_5.setText(continueText);
    // setup some python lists for storing info about the continueClick_5
    continueClick_5.clicked_name = [];
    gotValidClick = false; // until a click is received
    psychoJS.experiment.addData('Rules5.started', globalClock.getTime());
    Rules5MaxDuration = null
    // keep track of which components have finished
    Rules5Components = [];
    Rules5Components.push(introductionScreen_5);
    Rules5Components.push(continueButton5);
    Rules5Components.push(continueTextBlock_5);
    Rules5Components.push(continueClick_5);
    
    Rules5Components.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function Rules5RoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'Rules5' ---
    // get current time
    t = Rules5Clock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *introductionScreen_5* updates
    if (t >= 0.0 && introductionScreen_5.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      introductionScreen_5.tStart = t;  // (not accounting for frame time here)
      introductionScreen_5.frameNStart = frameN;  // exact frame index
      
      introductionScreen_5.setAutoDraw(true);
    }
    
    
    // if introductionScreen_5 is active this frame...
    if (introductionScreen_5.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *continueButton5* updates
    if (t >= 0.0 && continueButton5.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      continueButton5.tStart = t;  // (not accounting for frame time here)
      continueButton5.frameNStart = frameN;  // exact frame index
      
      continueButton5.setAutoDraw(true);
    }
    
    
    // if continueButton5 is active this frame...
    if (continueButton5.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *continueTextBlock_5* updates
    if (t >= 0.0 && continueTextBlock_5.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      continueTextBlock_5.tStart = t;  // (not accounting for frame time here)
      continueTextBlock_5.frameNStart = frameN;  // exact frame index
      
      continueTextBlock_5.setAutoDraw(true);
    }
    
    
    // if continueTextBlock_5 is active this frame...
    if (continueTextBlock_5.status === PsychoJS.Status.STARTED) {
    }
    
    // *continueClick_5* updates
    if (t >= 0.0 && continueClick_5.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      continueClick_5.tStart = t;  // (not accounting for frame time here)
      continueClick_5.frameNStart = frameN;  // exact frame index
      
      continueClick_5.status = PsychoJS.Status.STARTED;
      continueClick_5.mouseClock.reset();
      prevButtonState = continueClick_5.getPressed();  // if button is down already this ISN'T a new click
    }
    
    // if continueClick_5 is active this frame...
    if (continueClick_5.status === PsychoJS.Status.STARTED) {
      _mouseButtons = continueClick_5.getPressed();
      if (!_mouseButtons.every( (e,i,) => (e == prevButtonState[i]) )) { // button state changed?
        prevButtonState = _mouseButtons;
        if (_mouseButtons.reduce( (e, acc) => (e+acc) ) > 0) { // state changed to a new click
          // check if the mouse was inside our 'clickable' objects
          gotValidClick = false;
          continueClick_5.clickableObjects = eval(continueButton5)
          ;// make sure the mouse's clickable objects are an array
          if (!Array.isArray(continueClick_5.clickableObjects)) {
              continueClick_5.clickableObjects = [continueClick_5.clickableObjects];
          }
          // iterate through clickable objects and check each
          for (const obj of continueClick_5.clickableObjects) {
              if (obj.contains(continueClick_5)) {
                  gotValidClick = true;
                  continueClick_5.clicked_name.push(obj.name);
              }
          }
          // check if the mouse was inside our 'clickable' objects
          gotValidClick = false;
          continueClick_5.clickableObjects = eval(continueButton5)
          ;// make sure the mouse's clickable objects are an array
          if (!Array.isArray(continueClick_5.clickableObjects)) {
              continueClick_5.clickableObjects = [continueClick_5.clickableObjects];
          }
          // iterate through clickable objects and check each
          for (const obj of continueClick_5.clickableObjects) {
              if (obj.contains(continueClick_5)) {
                  gotValidClick = true;
                  continueClick_5.clicked_name.push(obj.name);
              }
          }
          if (gotValidClick === true) { // end routine on response
            continueRoutine = false;
          }
        }
      }
    }
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    Rules5Components.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function Rules5RoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'Rules5' ---
    Rules5Components.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('Rules5.stopped', globalClock.getTime());
    // store data for psychoJS.experiment (ExperimentHandler)
    // the Routine "Rules5" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var Rules6MaxDurationReached;
var Rules6MaxDuration;
var Rules6Components;
function Rules6RoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'Rules6' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    Rules6Clock.reset();
    routineTimer.reset();
    Rules6MaxDurationReached = false;
    // update component parameters for each repeat
    introductionScreen_6.setImage(intro6);
    continueTextBlock_6.setText(continueText);
    // setup some python lists for storing info about the continueClick_6
    continueClick_6.clicked_name = [];
    gotValidClick = false; // until a click is received
    psychoJS.experiment.addData('Rules6.started', globalClock.getTime());
    Rules6MaxDuration = null
    // keep track of which components have finished
    Rules6Components = [];
    Rules6Components.push(introductionScreen_6);
    Rules6Components.push(continueButton6);
    Rules6Components.push(continueTextBlock_6);
    Rules6Components.push(continueClick_6);
    
    Rules6Components.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function Rules6RoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'Rules6' ---
    // get current time
    t = Rules6Clock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *introductionScreen_6* updates
    if (t >= 0.0 && introductionScreen_6.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      introductionScreen_6.tStart = t;  // (not accounting for frame time here)
      introductionScreen_6.frameNStart = frameN;  // exact frame index
      
      introductionScreen_6.setAutoDraw(true);
    }
    
    
    // if introductionScreen_6 is active this frame...
    if (introductionScreen_6.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *continueButton6* updates
    if (t >= 0.0 && continueButton6.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      continueButton6.tStart = t;  // (not accounting for frame time here)
      continueButton6.frameNStart = frameN;  // exact frame index
      
      continueButton6.setAutoDraw(true);
    }
    
    
    // if continueButton6 is active this frame...
    if (continueButton6.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *continueTextBlock_6* updates
    if (t >= 0.0 && continueTextBlock_6.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      continueTextBlock_6.tStart = t;  // (not accounting for frame time here)
      continueTextBlock_6.frameNStart = frameN;  // exact frame index
      
      continueTextBlock_6.setAutoDraw(true);
    }
    
    
    // if continueTextBlock_6 is active this frame...
    if (continueTextBlock_6.status === PsychoJS.Status.STARTED) {
    }
    
    // *continueClick_6* updates
    if (t >= 0.0 && continueClick_6.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      continueClick_6.tStart = t;  // (not accounting for frame time here)
      continueClick_6.frameNStart = frameN;  // exact frame index
      
      continueClick_6.status = PsychoJS.Status.STARTED;
      continueClick_6.mouseClock.reset();
      prevButtonState = continueClick_6.getPressed();  // if button is down already this ISN'T a new click
    }
    
    // if continueClick_6 is active this frame...
    if (continueClick_6.status === PsychoJS.Status.STARTED) {
      _mouseButtons = continueClick_6.getPressed();
      if (!_mouseButtons.every( (e,i,) => (e == prevButtonState[i]) )) { // button state changed?
        prevButtonState = _mouseButtons;
        if (_mouseButtons.reduce( (e, acc) => (e+acc) ) > 0) { // state changed to a new click
          // check if the mouse was inside our 'clickable' objects
          gotValidClick = false;
          continueClick_6.clickableObjects = eval(continueButton6)
          ;// make sure the mouse's clickable objects are an array
          if (!Array.isArray(continueClick_6.clickableObjects)) {
              continueClick_6.clickableObjects = [continueClick_6.clickableObjects];
          }
          // iterate through clickable objects and check each
          for (const obj of continueClick_6.clickableObjects) {
              if (obj.contains(continueClick_6)) {
                  gotValidClick = true;
                  continueClick_6.clicked_name.push(obj.name);
              }
          }
          // check if the mouse was inside our 'clickable' objects
          gotValidClick = false;
          continueClick_6.clickableObjects = eval(continueButton6)
          ;// make sure the mouse's clickable objects are an array
          if (!Array.isArray(continueClick_6.clickableObjects)) {
              continueClick_6.clickableObjects = [continueClick_6.clickableObjects];
          }
          // iterate through clickable objects and check each
          for (const obj of continueClick_6.clickableObjects) {
              if (obj.contains(continueClick_6)) {
                  gotValidClick = true;
                  continueClick_6.clicked_name.push(obj.name);
              }
          }
          if (gotValidClick === true) { // end routine on response
            continueRoutine = false;
          }
        }
      }
    }
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    Rules6Components.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function Rules6RoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'Rules6' ---
    Rules6Components.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('Rules6.stopped', globalClock.getTime());
    // store data for psychoJS.experiment (ExperimentHandler)
    // the Routine "Rules6" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var Rules7MaxDurationReached;
var Rules7MaxDuration;
var Rules7Components;
function Rules7RoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'Rules7' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    Rules7Clock.reset();
    routineTimer.reset();
    Rules7MaxDurationReached = false;
    // update component parameters for each repeat
    introductionScreen_7.setImage(intro7);
    continueTextBlock_7.setText(continueText);
    // setup some python lists for storing info about the continueClick_7
    continueClick_7.clicked_name = [];
    gotValidClick = false; // until a click is received
    psychoJS.experiment.addData('Rules7.started', globalClock.getTime());
    Rules7MaxDuration = null
    // keep track of which components have finished
    Rules7Components = [];
    Rules7Components.push(introductionScreen_7);
    Rules7Components.push(continueButton7);
    Rules7Components.push(continueTextBlock_7);
    Rules7Components.push(continueClick_7);
    
    Rules7Components.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function Rules7RoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'Rules7' ---
    // get current time
    t = Rules7Clock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *introductionScreen_7* updates
    if (t >= 0.0 && introductionScreen_7.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      introductionScreen_7.tStart = t;  // (not accounting for frame time here)
      introductionScreen_7.frameNStart = frameN;  // exact frame index
      
      introductionScreen_7.setAutoDraw(true);
    }
    
    
    // if introductionScreen_7 is active this frame...
    if (introductionScreen_7.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *continueButton7* updates
    if (t >= 0.0 && continueButton7.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      continueButton7.tStart = t;  // (not accounting for frame time here)
      continueButton7.frameNStart = frameN;  // exact frame index
      
      continueButton7.setAutoDraw(true);
    }
    
    
    // if continueButton7 is active this frame...
    if (continueButton7.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *continueTextBlock_7* updates
    if (t >= 0.0 && continueTextBlock_7.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      continueTextBlock_7.tStart = t;  // (not accounting for frame time here)
      continueTextBlock_7.frameNStart = frameN;  // exact frame index
      
      continueTextBlock_7.setAutoDraw(true);
    }
    
    
    // if continueTextBlock_7 is active this frame...
    if (continueTextBlock_7.status === PsychoJS.Status.STARTED) {
    }
    
    // *continueClick_7* updates
    if (t >= 0.0 && continueClick_7.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      continueClick_7.tStart = t;  // (not accounting for frame time here)
      continueClick_7.frameNStart = frameN;  // exact frame index
      
      continueClick_7.status = PsychoJS.Status.STARTED;
      continueClick_7.mouseClock.reset();
      prevButtonState = continueClick_7.getPressed();  // if button is down already this ISN'T a new click
    }
    
    // if continueClick_7 is active this frame...
    if (continueClick_7.status === PsychoJS.Status.STARTED) {
      _mouseButtons = continueClick_7.getPressed();
      if (!_mouseButtons.every( (e,i,) => (e == prevButtonState[i]) )) { // button state changed?
        prevButtonState = _mouseButtons;
        if (_mouseButtons.reduce( (e, acc) => (e+acc) ) > 0) { // state changed to a new click
          // check if the mouse was inside our 'clickable' objects
          gotValidClick = false;
          continueClick_7.clickableObjects = eval(continueButton7)
          ;// make sure the mouse's clickable objects are an array
          if (!Array.isArray(continueClick_7.clickableObjects)) {
              continueClick_7.clickableObjects = [continueClick_7.clickableObjects];
          }
          // iterate through clickable objects and check each
          for (const obj of continueClick_7.clickableObjects) {
              if (obj.contains(continueClick_7)) {
                  gotValidClick = true;
                  continueClick_7.clicked_name.push(obj.name);
              }
          }
          // check if the mouse was inside our 'clickable' objects
          gotValidClick = false;
          continueClick_7.clickableObjects = eval(continueButton7)
          ;// make sure the mouse's clickable objects are an array
          if (!Array.isArray(continueClick_7.clickableObjects)) {
              continueClick_7.clickableObjects = [continueClick_7.clickableObjects];
          }
          // iterate through clickable objects and check each
          for (const obj of continueClick_7.clickableObjects) {
              if (obj.contains(continueClick_7)) {
                  gotValidClick = true;
                  continueClick_7.clicked_name.push(obj.name);
              }
          }
          if (gotValidClick === true) { // end routine on response
            continueRoutine = false;
          }
        }
      }
    }
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    Rules7Components.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function Rules7RoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'Rules7' ---
    Rules7Components.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('Rules7.stopped', globalClock.getTime());
    // store data for psychoJS.experiment (ExperimentHandler)
    // the Routine "Rules7" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var Rules8MaxDurationReached;
var Rules8MaxDuration;
var Rules8Components;
function Rules8RoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'Rules8' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    Rules8Clock.reset();
    routineTimer.reset();
    Rules8MaxDurationReached = false;
    // update component parameters for each repeat
    introductionScreen_8.setImage(intro8);
    continueTextBlock_8.setText(continueText);
    // setup some python lists for storing info about the continueClick_8
    continueClick_8.clicked_name = [];
    gotValidClick = false; // until a click is received
    psychoJS.experiment.addData('Rules8.started', globalClock.getTime());
    Rules8MaxDuration = null
    // keep track of which components have finished
    Rules8Components = [];
    Rules8Components.push(introductionScreen_8);
    Rules8Components.push(continueButton8);
    Rules8Components.push(continueTextBlock_8);
    Rules8Components.push(continueClick_8);
    
    Rules8Components.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function Rules8RoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'Rules8' ---
    // get current time
    t = Rules8Clock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *introductionScreen_8* updates
    if (t >= 0.0 && introductionScreen_8.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      introductionScreen_8.tStart = t;  // (not accounting for frame time here)
      introductionScreen_8.frameNStart = frameN;  // exact frame index
      
      introductionScreen_8.setAutoDraw(true);
    }
    
    
    // if introductionScreen_8 is active this frame...
    if (introductionScreen_8.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *continueButton8* updates
    if (t >= 0.0 && continueButton8.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      continueButton8.tStart = t;  // (not accounting for frame time here)
      continueButton8.frameNStart = frameN;  // exact frame index
      
      continueButton8.setAutoDraw(true);
    }
    
    
    // if continueButton8 is active this frame...
    if (continueButton8.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *continueTextBlock_8* updates
    if (t >= 0.0 && continueTextBlock_8.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      continueTextBlock_8.tStart = t;  // (not accounting for frame time here)
      continueTextBlock_8.frameNStart = frameN;  // exact frame index
      
      continueTextBlock_8.setAutoDraw(true);
    }
    
    
    // if continueTextBlock_8 is active this frame...
    if (continueTextBlock_8.status === PsychoJS.Status.STARTED) {
    }
    
    // *continueClick_8* updates
    if (t >= 0.0 && continueClick_8.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      continueClick_8.tStart = t;  // (not accounting for frame time here)
      continueClick_8.frameNStart = frameN;  // exact frame index
      
      continueClick_8.status = PsychoJS.Status.STARTED;
      continueClick_8.mouseClock.reset();
      prevButtonState = continueClick_8.getPressed();  // if button is down already this ISN'T a new click
    }
    
    // if continueClick_8 is active this frame...
    if (continueClick_8.status === PsychoJS.Status.STARTED) {
      _mouseButtons = continueClick_8.getPressed();
      if (!_mouseButtons.every( (e,i,) => (e == prevButtonState[i]) )) { // button state changed?
        prevButtonState = _mouseButtons;
        if (_mouseButtons.reduce( (e, acc) => (e+acc) ) > 0) { // state changed to a new click
          // check if the mouse was inside our 'clickable' objects
          gotValidClick = false;
          continueClick_8.clickableObjects = eval(continueButton8)
          ;// make sure the mouse's clickable objects are an array
          if (!Array.isArray(continueClick_8.clickableObjects)) {
              continueClick_8.clickableObjects = [continueClick_8.clickableObjects];
          }
          // iterate through clickable objects and check each
          for (const obj of continueClick_8.clickableObjects) {
              if (obj.contains(continueClick_8)) {
                  gotValidClick = true;
                  continueClick_8.clicked_name.push(obj.name);
              }
          }
          // check if the mouse was inside our 'clickable' objects
          gotValidClick = false;
          continueClick_8.clickableObjects = eval(continueButton8)
          ;// make sure the mouse's clickable objects are an array
          if (!Array.isArray(continueClick_8.clickableObjects)) {
              continueClick_8.clickableObjects = [continueClick_8.clickableObjects];
          }
          // iterate through clickable objects and check each
          for (const obj of continueClick_8.clickableObjects) {
              if (obj.contains(continueClick_8)) {
                  gotValidClick = true;
                  continueClick_8.clicked_name.push(obj.name);
              }
          }
          if (gotValidClick === true) { // end routine on response
            continueRoutine = false;
          }
        }
      }
    }
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    Rules8Components.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function Rules8RoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'Rules8' ---
    Rules8Components.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('Rules8.stopped', globalClock.getTime());
    // store data for psychoJS.experiment (ExperimentHandler)
    // the Routine "Rules8" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var Rules9MaxDurationReached;
var Rules9MaxDuration;
var Rules9Components;
function Rules9RoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'Rules9' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    Rules9Clock.reset();
    routineTimer.reset();
    Rules9MaxDurationReached = false;
    // update component parameters for each repeat
    introductionScreen_9.setImage(intro9);
    continueTextBlock_9.setText(continueText);
    // setup some python lists for storing info about the continueClick_9
    continueClick_9.clicked_name = [];
    gotValidClick = false; // until a click is received
    psychoJS.experiment.addData('Rules9.started', globalClock.getTime());
    Rules9MaxDuration = null
    // keep track of which components have finished
    Rules9Components = [];
    Rules9Components.push(introductionScreen_9);
    Rules9Components.push(continueButton9);
    Rules9Components.push(continueTextBlock_9);
    Rules9Components.push(continueClick_9);
    
    Rules9Components.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function Rules9RoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'Rules9' ---
    // get current time
    t = Rules9Clock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *introductionScreen_9* updates
    if (t >= 0.0 && introductionScreen_9.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      introductionScreen_9.tStart = t;  // (not accounting for frame time here)
      introductionScreen_9.frameNStart = frameN;  // exact frame index
      
      introductionScreen_9.setAutoDraw(true);
    }
    
    
    // if introductionScreen_9 is active this frame...
    if (introductionScreen_9.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *continueButton9* updates
    if (t >= 0.0 && continueButton9.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      continueButton9.tStart = t;  // (not accounting for frame time here)
      continueButton9.frameNStart = frameN;  // exact frame index
      
      continueButton9.setAutoDraw(true);
    }
    
    
    // if continueButton9 is active this frame...
    if (continueButton9.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *continueTextBlock_9* updates
    if (t >= 0.0 && continueTextBlock_9.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      continueTextBlock_9.tStart = t;  // (not accounting for frame time here)
      continueTextBlock_9.frameNStart = frameN;  // exact frame index
      
      continueTextBlock_9.setAutoDraw(true);
    }
    
    
    // if continueTextBlock_9 is active this frame...
    if (continueTextBlock_9.status === PsychoJS.Status.STARTED) {
    }
    
    // *continueClick_9* updates
    if (t >= 0.0 && continueClick_9.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      continueClick_9.tStart = t;  // (not accounting for frame time here)
      continueClick_9.frameNStart = frameN;  // exact frame index
      
      continueClick_9.status = PsychoJS.Status.STARTED;
      continueClick_9.mouseClock.reset();
      prevButtonState = continueClick_9.getPressed();  // if button is down already this ISN'T a new click
    }
    
    // if continueClick_9 is active this frame...
    if (continueClick_9.status === PsychoJS.Status.STARTED) {
      _mouseButtons = continueClick_9.getPressed();
      if (!_mouseButtons.every( (e,i,) => (e == prevButtonState[i]) )) { // button state changed?
        prevButtonState = _mouseButtons;
        if (_mouseButtons.reduce( (e, acc) => (e+acc) ) > 0) { // state changed to a new click
          // check if the mouse was inside our 'clickable' objects
          gotValidClick = false;
          continueClick_9.clickableObjects = eval(continueButton9)
          ;// make sure the mouse's clickable objects are an array
          if (!Array.isArray(continueClick_9.clickableObjects)) {
              continueClick_9.clickableObjects = [continueClick_9.clickableObjects];
          }
          // iterate through clickable objects and check each
          for (const obj of continueClick_9.clickableObjects) {
              if (obj.contains(continueClick_9)) {
                  gotValidClick = true;
                  continueClick_9.clicked_name.push(obj.name);
              }
          }
          // check if the mouse was inside our 'clickable' objects
          gotValidClick = false;
          continueClick_9.clickableObjects = eval(continueButton9)
          ;// make sure the mouse's clickable objects are an array
          if (!Array.isArray(continueClick_9.clickableObjects)) {
              continueClick_9.clickableObjects = [continueClick_9.clickableObjects];
          }
          // iterate through clickable objects and check each
          for (const obj of continueClick_9.clickableObjects) {
              if (obj.contains(continueClick_9)) {
                  gotValidClick = true;
                  continueClick_9.clicked_name.push(obj.name);
              }
          }
          if (gotValidClick === true) { // end routine on response
            continueRoutine = false;
          }
        }
      }
    }
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    Rules9Components.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function Rules9RoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'Rules9' ---
    Rules9Components.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('Rules9.stopped', globalClock.getTime());
    // store data for psychoJS.experiment (ExperimentHandler)
    // the Routine "Rules9" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var Rules10MaxDurationReached;
var Rules10MaxDuration;
var Rules10Components;
function Rules10RoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'Rules10' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    Rules10Clock.reset();
    routineTimer.reset();
    Rules10MaxDurationReached = false;
    // update component parameters for each repeat
    introductionScreen_10.setImage(intro10);
    continueTextBlock_10.setText(continueText);
    // setup some python lists for storing info about the continueClick_10
    continueClick_10.clicked_name = [];
    gotValidClick = false; // until a click is received
    psychoJS.experiment.addData('Rules10.started', globalClock.getTime());
    Rules10MaxDuration = null
    // keep track of which components have finished
    Rules10Components = [];
    Rules10Components.push(introductionScreen_10);
    Rules10Components.push(continueButton10);
    Rules10Components.push(continueTextBlock_10);
    Rules10Components.push(continueClick_10);
    
    Rules10Components.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function Rules10RoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'Rules10' ---
    // get current time
    t = Rules10Clock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *introductionScreen_10* updates
    if (t >= 0.0 && introductionScreen_10.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      introductionScreen_10.tStart = t;  // (not accounting for frame time here)
      introductionScreen_10.frameNStart = frameN;  // exact frame index
      
      introductionScreen_10.setAutoDraw(true);
    }
    
    
    // if introductionScreen_10 is active this frame...
    if (introductionScreen_10.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *continueButton10* updates
    if (t >= 0.0 && continueButton10.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      continueButton10.tStart = t;  // (not accounting for frame time here)
      continueButton10.frameNStart = frameN;  // exact frame index
      
      continueButton10.setAutoDraw(true);
    }
    
    
    // if continueButton10 is active this frame...
    if (continueButton10.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *continueTextBlock_10* updates
    if (t >= 0.0 && continueTextBlock_10.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      continueTextBlock_10.tStart = t;  // (not accounting for frame time here)
      continueTextBlock_10.frameNStart = frameN;  // exact frame index
      
      continueTextBlock_10.setAutoDraw(true);
    }
    
    
    // if continueTextBlock_10 is active this frame...
    if (continueTextBlock_10.status === PsychoJS.Status.STARTED) {
    }
    
    // *continueClick_10* updates
    if (t >= 0.0 && continueClick_10.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      continueClick_10.tStart = t;  // (not accounting for frame time here)
      continueClick_10.frameNStart = frameN;  // exact frame index
      
      continueClick_10.status = PsychoJS.Status.STARTED;
      continueClick_10.mouseClock.reset();
      prevButtonState = continueClick_10.getPressed();  // if button is down already this ISN'T a new click
    }
    
    // if continueClick_10 is active this frame...
    if (continueClick_10.status === PsychoJS.Status.STARTED) {
      _mouseButtons = continueClick_10.getPressed();
      if (!_mouseButtons.every( (e,i,) => (e == prevButtonState[i]) )) { // button state changed?
        prevButtonState = _mouseButtons;
        if (_mouseButtons.reduce( (e, acc) => (e+acc) ) > 0) { // state changed to a new click
          // check if the mouse was inside our 'clickable' objects
          gotValidClick = false;
          continueClick_10.clickableObjects = eval(continueButton10)
          ;// make sure the mouse's clickable objects are an array
          if (!Array.isArray(continueClick_10.clickableObjects)) {
              continueClick_10.clickableObjects = [continueClick_10.clickableObjects];
          }
          // iterate through clickable objects and check each
          for (const obj of continueClick_10.clickableObjects) {
              if (obj.contains(continueClick_10)) {
                  gotValidClick = true;
                  continueClick_10.clicked_name.push(obj.name);
              }
          }
          // check if the mouse was inside our 'clickable' objects
          gotValidClick = false;
          continueClick_10.clickableObjects = eval(continueButton10)
          ;// make sure the mouse's clickable objects are an array
          if (!Array.isArray(continueClick_10.clickableObjects)) {
              continueClick_10.clickableObjects = [continueClick_10.clickableObjects];
          }
          // iterate through clickable objects and check each
          for (const obj of continueClick_10.clickableObjects) {
              if (obj.contains(continueClick_10)) {
                  gotValidClick = true;
                  continueClick_10.clicked_name.push(obj.name);
              }
          }
          if (gotValidClick === true) { // end routine on response
            continueRoutine = false;
          }
        }
      }
    }
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    Rules10Components.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function Rules10RoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'Rules10' ---
    Rules10Components.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('Rules10.stopped', globalClock.getTime());
    // store data for psychoJS.experiment (ExperimentHandler)
    // the Routine "Rules10" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var Rules11MaxDurationReached;
var Rules11MaxDuration;
var Rules11Components;
function Rules11RoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'Rules11' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    Rules11Clock.reset();
    routineTimer.reset();
    Rules11MaxDurationReached = false;
    // update component parameters for each repeat
    introductionScreen_11.setImage(intro11);
    continueTextBlock_11.setText(playText);
    // setup some python lists for storing info about the continueClick_11
    continueClick_11.clicked_name = [];
    gotValidClick = false; // until a click is received
    psychoJS.experiment.addData('Rules11.started', globalClock.getTime());
    Rules11MaxDuration = null
    // keep track of which components have finished
    Rules11Components = [];
    Rules11Components.push(introductionScreen_11);
    Rules11Components.push(continueButton10_2);
    Rules11Components.push(continueTextBlock_11);
    Rules11Components.push(continueClick_11);
    
    Rules11Components.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function Rules11RoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'Rules11' ---
    // get current time
    t = Rules11Clock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *introductionScreen_11* updates
    if (t >= 0.0 && introductionScreen_11.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      introductionScreen_11.tStart = t;  // (not accounting for frame time here)
      introductionScreen_11.frameNStart = frameN;  // exact frame index
      
      introductionScreen_11.setAutoDraw(true);
    }
    
    
    // if introductionScreen_11 is active this frame...
    if (introductionScreen_11.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *continueButton10_2* updates
    if (t >= 0.0 && continueButton10_2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      continueButton10_2.tStart = t;  // (not accounting for frame time here)
      continueButton10_2.frameNStart = frameN;  // exact frame index
      
      continueButton10_2.setAutoDraw(true);
    }
    
    
    // if continueButton10_2 is active this frame...
    if (continueButton10_2.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *continueTextBlock_11* updates
    if (t >= 0.0 && continueTextBlock_11.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      continueTextBlock_11.tStart = t;  // (not accounting for frame time here)
      continueTextBlock_11.frameNStart = frameN;  // exact frame index
      
      continueTextBlock_11.setAutoDraw(true);
    }
    
    
    // if continueTextBlock_11 is active this frame...
    if (continueTextBlock_11.status === PsychoJS.Status.STARTED) {
    }
    
    // *continueClick_11* updates
    if (t >= 0.0 && continueClick_11.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      continueClick_11.tStart = t;  // (not accounting for frame time here)
      continueClick_11.frameNStart = frameN;  // exact frame index
      
      continueClick_11.status = PsychoJS.Status.STARTED;
      continueClick_11.mouseClock.reset();
      prevButtonState = continueClick_11.getPressed();  // if button is down already this ISN'T a new click
    }
    
    // if continueClick_11 is active this frame...
    if (continueClick_11.status === PsychoJS.Status.STARTED) {
      _mouseButtons = continueClick_11.getPressed();
      if (!_mouseButtons.every( (e,i,) => (e == prevButtonState[i]) )) { // button state changed?
        prevButtonState = _mouseButtons;
        if (_mouseButtons.reduce( (e, acc) => (e+acc) ) > 0) { // state changed to a new click
          // check if the mouse was inside our 'clickable' objects
          gotValidClick = false;
          continueClick_11.clickableObjects = eval(continueButton10)
          ;// make sure the mouse's clickable objects are an array
          if (!Array.isArray(continueClick_11.clickableObjects)) {
              continueClick_11.clickableObjects = [continueClick_11.clickableObjects];
          }
          // iterate through clickable objects and check each
          for (const obj of continueClick_11.clickableObjects) {
              if (obj.contains(continueClick_11)) {
                  gotValidClick = true;
                  continueClick_11.clicked_name.push(obj.name);
              }
          }
          // check if the mouse was inside our 'clickable' objects
          gotValidClick = false;
          continueClick_11.clickableObjects = eval(continueButton10)
          ;// make sure the mouse's clickable objects are an array
          if (!Array.isArray(continueClick_11.clickableObjects)) {
              continueClick_11.clickableObjects = [continueClick_11.clickableObjects];
          }
          // iterate through clickable objects and check each
          for (const obj of continueClick_11.clickableObjects) {
              if (obj.contains(continueClick_11)) {
                  gotValidClick = true;
                  continueClick_11.clicked_name.push(obj.name);
              }
          }
          if (gotValidClick === true) { // end routine on response
            continueRoutine = false;
          }
        }
      }
    }
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    Rules11Components.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function Rules11RoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'Rules11' ---
    Rules11Components.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('Rules11.stopped', globalClock.getTime());
    // store data for psychoJS.experiment (ExperimentHandler)
    // the Routine "Rules11" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var Rules1_spaceMaxDurationReached;
var Rules1_spaceMaxDuration;
var Rules1_spaceComponents;
function Rules1_spaceRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'Rules1_space' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    Rules1_spaceClock.reset();
    routineTimer.reset();
    Rules1_spaceMaxDurationReached = false;
    // update component parameters for each repeat
    introductionScreen_12.setImage(intro1_space);
    continueTextBlock_12.setText(continueText);
    // setup some python lists for storing info about the continueClick_12
    continueClick_12.clicked_name = [];
    gotValidClick = false; // until a click is received
    psychoJS.experiment.addData('Rules1_space.started', globalClock.getTime());
    Rules1_spaceMaxDuration = null
    // keep track of which components have finished
    Rules1_spaceComponents = [];
    Rules1_spaceComponents.push(introductionScreen_12);
    Rules1_spaceComponents.push(continueButton1_2);
    Rules1_spaceComponents.push(continueTextBlock_12);
    Rules1_spaceComponents.push(continueClick_12);
    
    Rules1_spaceComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function Rules1_spaceRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'Rules1_space' ---
    // get current time
    t = Rules1_spaceClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *introductionScreen_12* updates
    if (t >= 0.0 && introductionScreen_12.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      introductionScreen_12.tStart = t;  // (not accounting for frame time here)
      introductionScreen_12.frameNStart = frameN;  // exact frame index
      
      introductionScreen_12.setAutoDraw(true);
    }
    
    
    // if introductionScreen_12 is active this frame...
    if (introductionScreen_12.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *continueButton1_2* updates
    if (t >= 0.0 && continueButton1_2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      continueButton1_2.tStart = t;  // (not accounting for frame time here)
      continueButton1_2.frameNStart = frameN;  // exact frame index
      
      continueButton1_2.setAutoDraw(true);
    }
    
    
    // if continueButton1_2 is active this frame...
    if (continueButton1_2.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *continueTextBlock_12* updates
    if (t >= 0.0 && continueTextBlock_12.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      continueTextBlock_12.tStart = t;  // (not accounting for frame time here)
      continueTextBlock_12.frameNStart = frameN;  // exact frame index
      
      continueTextBlock_12.setAutoDraw(true);
    }
    
    
    // if continueTextBlock_12 is active this frame...
    if (continueTextBlock_12.status === PsychoJS.Status.STARTED) {
    }
    
    // *continueClick_12* updates
    if (t >= 0.0 && continueClick_12.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      continueClick_12.tStart = t;  // (not accounting for frame time here)
      continueClick_12.frameNStart = frameN;  // exact frame index
      
      continueClick_12.status = PsychoJS.Status.STARTED;
      continueClick_12.mouseClock.reset();
      prevButtonState = continueClick_12.getPressed();  // if button is down already this ISN'T a new click
    }
    
    // if continueClick_12 is active this frame...
    if (continueClick_12.status === PsychoJS.Status.STARTED) {
      _mouseButtons = continueClick_12.getPressed();
      if (!_mouseButtons.every( (e,i,) => (e == prevButtonState[i]) )) { // button state changed?
        prevButtonState = _mouseButtons;
        if (_mouseButtons.reduce( (e, acc) => (e+acc) ) > 0) { // state changed to a new click
          // check if the mouse was inside our 'clickable' objects
          gotValidClick = false;
          continueClick_12.clickableObjects = eval(continueButton1)
          ;// make sure the mouse's clickable objects are an array
          if (!Array.isArray(continueClick_12.clickableObjects)) {
              continueClick_12.clickableObjects = [continueClick_12.clickableObjects];
          }
          // iterate through clickable objects and check each
          for (const obj of continueClick_12.clickableObjects) {
              if (obj.contains(continueClick_12)) {
                  gotValidClick = true;
                  continueClick_12.clicked_name.push(obj.name);
              }
          }
          // check if the mouse was inside our 'clickable' objects
          gotValidClick = false;
          continueClick_12.clickableObjects = eval(continueButton1)
          ;// make sure the mouse's clickable objects are an array
          if (!Array.isArray(continueClick_12.clickableObjects)) {
              continueClick_12.clickableObjects = [continueClick_12.clickableObjects];
          }
          // iterate through clickable objects and check each
          for (const obj of continueClick_12.clickableObjects) {
              if (obj.contains(continueClick_12)) {
                  gotValidClick = true;
                  continueClick_12.clicked_name.push(obj.name);
              }
          }
          if (gotValidClick === true) { // end routine on response
            continueRoutine = false;
          }
        }
      }
    }
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    Rules1_spaceComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function Rules1_spaceRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'Rules1_space' ---
    Rules1_spaceComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('Rules1_space.stopped', globalClock.getTime());
    // store data for psychoJS.experiment (ExperimentHandler)
    // the Routine "Rules1_space" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var Rules2_spaceMaxDurationReached;
var Rules2_spaceMaxDuration;
var Rules2_spaceComponents;
function Rules2_spaceRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'Rules2_space' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    Rules2_spaceClock.reset();
    routineTimer.reset();
    Rules2_spaceMaxDurationReached = false;
    // update component parameters for each repeat
    introductionScreen_13.setImage(intro2_space);
    continueTextBlock_13.setText(continueText);
    // setup some python lists for storing info about the continueClick_13
    continueClick_13.clicked_name = [];
    gotValidClick = false; // until a click is received
    psychoJS.experiment.addData('Rules2_space.started', globalClock.getTime());
    Rules2_spaceMaxDuration = null
    // keep track of which components have finished
    Rules2_spaceComponents = [];
    Rules2_spaceComponents.push(introductionScreen_13);
    Rules2_spaceComponents.push(continueButton2_2);
    Rules2_spaceComponents.push(continueTextBlock_13);
    Rules2_spaceComponents.push(continueClick_13);
    
    Rules2_spaceComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function Rules2_spaceRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'Rules2_space' ---
    // get current time
    t = Rules2_spaceClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *introductionScreen_13* updates
    if (t >= 0.0 && introductionScreen_13.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      introductionScreen_13.tStart = t;  // (not accounting for frame time here)
      introductionScreen_13.frameNStart = frameN;  // exact frame index
      
      introductionScreen_13.setAutoDraw(true);
    }
    
    
    // if introductionScreen_13 is active this frame...
    if (introductionScreen_13.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *continueButton2_2* updates
    if (t >= 0.0 && continueButton2_2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      continueButton2_2.tStart = t;  // (not accounting for frame time here)
      continueButton2_2.frameNStart = frameN;  // exact frame index
      
      continueButton2_2.setAutoDraw(true);
    }
    
    
    // if continueButton2_2 is active this frame...
    if (continueButton2_2.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *continueTextBlock_13* updates
    if (t >= 0.0 && continueTextBlock_13.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      continueTextBlock_13.tStart = t;  // (not accounting for frame time here)
      continueTextBlock_13.frameNStart = frameN;  // exact frame index
      
      continueTextBlock_13.setAutoDraw(true);
    }
    
    
    // if continueTextBlock_13 is active this frame...
    if (continueTextBlock_13.status === PsychoJS.Status.STARTED) {
    }
    
    // *continueClick_13* updates
    if (t >= 0.0 && continueClick_13.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      continueClick_13.tStart = t;  // (not accounting for frame time here)
      continueClick_13.frameNStart = frameN;  // exact frame index
      
      continueClick_13.status = PsychoJS.Status.STARTED;
      continueClick_13.mouseClock.reset();
      prevButtonState = continueClick_13.getPressed();  // if button is down already this ISN'T a new click
    }
    
    // if continueClick_13 is active this frame...
    if (continueClick_13.status === PsychoJS.Status.STARTED) {
      _mouseButtons = continueClick_13.getPressed();
      if (!_mouseButtons.every( (e,i,) => (e == prevButtonState[i]) )) { // button state changed?
        prevButtonState = _mouseButtons;
        if (_mouseButtons.reduce( (e, acc) => (e+acc) ) > 0) { // state changed to a new click
          // check if the mouse was inside our 'clickable' objects
          gotValidClick = false;
          continueClick_13.clickableObjects = eval(continueButton2)
          ;// make sure the mouse's clickable objects are an array
          if (!Array.isArray(continueClick_13.clickableObjects)) {
              continueClick_13.clickableObjects = [continueClick_13.clickableObjects];
          }
          // iterate through clickable objects and check each
          for (const obj of continueClick_13.clickableObjects) {
              if (obj.contains(continueClick_13)) {
                  gotValidClick = true;
                  continueClick_13.clicked_name.push(obj.name);
              }
          }
          // check if the mouse was inside our 'clickable' objects
          gotValidClick = false;
          continueClick_13.clickableObjects = eval(continueButton2)
          ;// make sure the mouse's clickable objects are an array
          if (!Array.isArray(continueClick_13.clickableObjects)) {
              continueClick_13.clickableObjects = [continueClick_13.clickableObjects];
          }
          // iterate through clickable objects and check each
          for (const obj of continueClick_13.clickableObjects) {
              if (obj.contains(continueClick_13)) {
                  gotValidClick = true;
                  continueClick_13.clicked_name.push(obj.name);
              }
          }
          if (gotValidClick === true) { // end routine on response
            continueRoutine = false;
          }
        }
      }
    }
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    Rules2_spaceComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function Rules2_spaceRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'Rules2_space' ---
    Rules2_spaceComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('Rules2_space.stopped', globalClock.getTime());
    // store data for psychoJS.experiment (ExperimentHandler)
    // the Routine "Rules2_space" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var Rules3_spaceMaxDurationReached;
var Rules3_spaceMaxDuration;
var Rules3_spaceComponents;
function Rules3_spaceRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'Rules3_space' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    Rules3_spaceClock.reset();
    routineTimer.reset();
    Rules3_spaceMaxDurationReached = false;
    // update component parameters for each repeat
    introductionScreen_14.setImage(intro3_space);
    continueTextBlock_14.setText(continueText);
    // setup some python lists for storing info about the continueClick_14
    continueClick_14.clicked_name = [];
    gotValidClick = false; // until a click is received
    psychoJS.experiment.addData('Rules3_space.started', globalClock.getTime());
    Rules3_spaceMaxDuration = null
    // keep track of which components have finished
    Rules3_spaceComponents = [];
    Rules3_spaceComponents.push(introductionScreen_14);
    Rules3_spaceComponents.push(continueButton3_2);
    Rules3_spaceComponents.push(continueTextBlock_14);
    Rules3_spaceComponents.push(continueClick_14);
    
    Rules3_spaceComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function Rules3_spaceRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'Rules3_space' ---
    // get current time
    t = Rules3_spaceClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *introductionScreen_14* updates
    if (t >= 0.0 && introductionScreen_14.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      introductionScreen_14.tStart = t;  // (not accounting for frame time here)
      introductionScreen_14.frameNStart = frameN;  // exact frame index
      
      introductionScreen_14.setAutoDraw(true);
    }
    
    
    // if introductionScreen_14 is active this frame...
    if (introductionScreen_14.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *continueButton3_2* updates
    if (t >= 0.0 && continueButton3_2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      continueButton3_2.tStart = t;  // (not accounting for frame time here)
      continueButton3_2.frameNStart = frameN;  // exact frame index
      
      continueButton3_2.setAutoDraw(true);
    }
    
    
    // if continueButton3_2 is active this frame...
    if (continueButton3_2.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *continueTextBlock_14* updates
    if (t >= 0.0 && continueTextBlock_14.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      continueTextBlock_14.tStart = t;  // (not accounting for frame time here)
      continueTextBlock_14.frameNStart = frameN;  // exact frame index
      
      continueTextBlock_14.setAutoDraw(true);
    }
    
    
    // if continueTextBlock_14 is active this frame...
    if (continueTextBlock_14.status === PsychoJS.Status.STARTED) {
    }
    
    // *continueClick_14* updates
    if (t >= 0.0 && continueClick_14.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      continueClick_14.tStart = t;  // (not accounting for frame time here)
      continueClick_14.frameNStart = frameN;  // exact frame index
      
      continueClick_14.status = PsychoJS.Status.STARTED;
      continueClick_14.mouseClock.reset();
      prevButtonState = continueClick_14.getPressed();  // if button is down already this ISN'T a new click
    }
    
    // if continueClick_14 is active this frame...
    if (continueClick_14.status === PsychoJS.Status.STARTED) {
      _mouseButtons = continueClick_14.getPressed();
      if (!_mouseButtons.every( (e,i,) => (e == prevButtonState[i]) )) { // button state changed?
        prevButtonState = _mouseButtons;
        if (_mouseButtons.reduce( (e, acc) => (e+acc) ) > 0) { // state changed to a new click
          // check if the mouse was inside our 'clickable' objects
          gotValidClick = false;
          continueClick_14.clickableObjects = eval(continueButton3)
          ;// make sure the mouse's clickable objects are an array
          if (!Array.isArray(continueClick_14.clickableObjects)) {
              continueClick_14.clickableObjects = [continueClick_14.clickableObjects];
          }
          // iterate through clickable objects and check each
          for (const obj of continueClick_14.clickableObjects) {
              if (obj.contains(continueClick_14)) {
                  gotValidClick = true;
                  continueClick_14.clicked_name.push(obj.name);
              }
          }
          // check if the mouse was inside our 'clickable' objects
          gotValidClick = false;
          continueClick_14.clickableObjects = eval(continueButton3)
          ;// make sure the mouse's clickable objects are an array
          if (!Array.isArray(continueClick_14.clickableObjects)) {
              continueClick_14.clickableObjects = [continueClick_14.clickableObjects];
          }
          // iterate through clickable objects and check each
          for (const obj of continueClick_14.clickableObjects) {
              if (obj.contains(continueClick_14)) {
                  gotValidClick = true;
                  continueClick_14.clicked_name.push(obj.name);
              }
          }
          if (gotValidClick === true) { // end routine on response
            continueRoutine = false;
          }
        }
      }
    }
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    Rules3_spaceComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function Rules3_spaceRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'Rules3_space' ---
    Rules3_spaceComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('Rules3_space.stopped', globalClock.getTime());
    // store data for psychoJS.experiment (ExperimentHandler)
    // the Routine "Rules3_space" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var Rules4_spaceMaxDurationReached;
var Rules4_spaceMaxDuration;
var Rules4_spaceComponents;
function Rules4_spaceRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'Rules4_space' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    Rules4_spaceClock.reset();
    routineTimer.reset();
    Rules4_spaceMaxDurationReached = false;
    // update component parameters for each repeat
    introductionScreen_15.setImage(intro4_space);
    continueTextBlock_15.setText(continueText);
    // setup some python lists for storing info about the continueClick_15
    continueClick_15.clicked_name = [];
    gotValidClick = false; // until a click is received
    psychoJS.experiment.addData('Rules4_space.started', globalClock.getTime());
    Rules4_spaceMaxDuration = null
    // keep track of which components have finished
    Rules4_spaceComponents = [];
    Rules4_spaceComponents.push(introductionScreen_15);
    Rules4_spaceComponents.push(continueButton4_2);
    Rules4_spaceComponents.push(continueTextBlock_15);
    Rules4_spaceComponents.push(continueClick_15);
    
    Rules4_spaceComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function Rules4_spaceRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'Rules4_space' ---
    // get current time
    t = Rules4_spaceClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *introductionScreen_15* updates
    if (t >= 0.0 && introductionScreen_15.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      introductionScreen_15.tStart = t;  // (not accounting for frame time here)
      introductionScreen_15.frameNStart = frameN;  // exact frame index
      
      introductionScreen_15.setAutoDraw(true);
    }
    
    
    // if introductionScreen_15 is active this frame...
    if (introductionScreen_15.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *continueButton4_2* updates
    if (t >= 0.0 && continueButton4_2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      continueButton4_2.tStart = t;  // (not accounting for frame time here)
      continueButton4_2.frameNStart = frameN;  // exact frame index
      
      continueButton4_2.setAutoDraw(true);
    }
    
    
    // if continueButton4_2 is active this frame...
    if (continueButton4_2.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *continueTextBlock_15* updates
    if (t >= 0.0 && continueTextBlock_15.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      continueTextBlock_15.tStart = t;  // (not accounting for frame time here)
      continueTextBlock_15.frameNStart = frameN;  // exact frame index
      
      continueTextBlock_15.setAutoDraw(true);
    }
    
    
    // if continueTextBlock_15 is active this frame...
    if (continueTextBlock_15.status === PsychoJS.Status.STARTED) {
    }
    
    // *continueClick_15* updates
    if (t >= 0.0 && continueClick_15.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      continueClick_15.tStart = t;  // (not accounting for frame time here)
      continueClick_15.frameNStart = frameN;  // exact frame index
      
      continueClick_15.status = PsychoJS.Status.STARTED;
      continueClick_15.mouseClock.reset();
      prevButtonState = continueClick_15.getPressed();  // if button is down already this ISN'T a new click
    }
    
    // if continueClick_15 is active this frame...
    if (continueClick_15.status === PsychoJS.Status.STARTED) {
      _mouseButtons = continueClick_15.getPressed();
      if (!_mouseButtons.every( (e,i,) => (e == prevButtonState[i]) )) { // button state changed?
        prevButtonState = _mouseButtons;
        if (_mouseButtons.reduce( (e, acc) => (e+acc) ) > 0) { // state changed to a new click
          // check if the mouse was inside our 'clickable' objects
          gotValidClick = false;
          continueClick_15.clickableObjects = eval(continueButton4)
          ;// make sure the mouse's clickable objects are an array
          if (!Array.isArray(continueClick_15.clickableObjects)) {
              continueClick_15.clickableObjects = [continueClick_15.clickableObjects];
          }
          // iterate through clickable objects and check each
          for (const obj of continueClick_15.clickableObjects) {
              if (obj.contains(continueClick_15)) {
                  gotValidClick = true;
                  continueClick_15.clicked_name.push(obj.name);
              }
          }
          // check if the mouse was inside our 'clickable' objects
          gotValidClick = false;
          continueClick_15.clickableObjects = eval(continueButton4)
          ;// make sure the mouse's clickable objects are an array
          if (!Array.isArray(continueClick_15.clickableObjects)) {
              continueClick_15.clickableObjects = [continueClick_15.clickableObjects];
          }
          // iterate through clickable objects and check each
          for (const obj of continueClick_15.clickableObjects) {
              if (obj.contains(continueClick_15)) {
                  gotValidClick = true;
                  continueClick_15.clicked_name.push(obj.name);
              }
          }
          if (gotValidClick === true) { // end routine on response
            continueRoutine = false;
          }
        }
      }
    }
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    Rules4_spaceComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function Rules4_spaceRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'Rules4_space' ---
    Rules4_spaceComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('Rules4_space.stopped', globalClock.getTime());
    // store data for psychoJS.experiment (ExperimentHandler)
    // the Routine "Rules4_space" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var IntroductionMaxDurationReached;
var IntroductionMaxDuration;
var IntroductionComponents;
function IntroductionRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'Introduction' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    IntroductionClock.reset();
    routineTimer.reset();
    IntroductionMaxDurationReached = false;
    // update component parameters for each repeat
    playTextBlock.setText(playText);
    // setup some python lists for storing info about the playClick
    playClick.clicked_name = [];
    gotValidClick = false; // until a click is received
    psychoJS.experiment.addData('Introduction.started', globalClock.getTime());
    IntroductionMaxDuration = null
    // keep track of which components have finished
    IntroductionComponents = [];
    IntroductionComponents.push(titleScreen);
    IntroductionComponents.push(playButton);
    IntroductionComponents.push(playTextBlock);
    IntroductionComponents.push(playClick);
    
    IntroductionComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function IntroductionRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'Introduction' ---
    // get current time
    t = IntroductionClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *titleScreen* updates
    if (t >= 0.0 && titleScreen.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      titleScreen.tStart = t;  // (not accounting for frame time here)
      titleScreen.frameNStart = frameN;  // exact frame index
      
      titleScreen.setAutoDraw(true);
    }
    
    
    // if titleScreen is active this frame...
    if (titleScreen.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *playButton* updates
    if (t >= 0.0 && playButton.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      playButton.tStart = t;  // (not accounting for frame time here)
      playButton.frameNStart = frameN;  // exact frame index
      
      playButton.setAutoDraw(true);
    }
    
    
    // if playButton is active this frame...
    if (playButton.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *playTextBlock* updates
    if (t >= 0.0 && playTextBlock.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      playTextBlock.tStart = t;  // (not accounting for frame time here)
      playTextBlock.frameNStart = frameN;  // exact frame index
      
      playTextBlock.setAutoDraw(true);
    }
    
    
    // if playTextBlock is active this frame...
    if (playTextBlock.status === PsychoJS.Status.STARTED) {
    }
    
    // *playClick* updates
    if (t >= 0.0 && playClick.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      playClick.tStart = t;  // (not accounting for frame time here)
      playClick.frameNStart = frameN;  // exact frame index
      
      playClick.status = PsychoJS.Status.STARTED;
      playClick.mouseClock.reset();
      prevButtonState = playClick.getPressed();  // if button is down already this ISN'T a new click
    }
    
    // if playClick is active this frame...
    if (playClick.status === PsychoJS.Status.STARTED) {
      _mouseButtons = playClick.getPressed();
      if (!_mouseButtons.every( (e,i,) => (e == prevButtonState[i]) )) { // button state changed?
        prevButtonState = _mouseButtons;
        if (_mouseButtons.reduce( (e, acc) => (e+acc) ) > 0) { // state changed to a new click
          // check if the mouse was inside our 'clickable' objects
          gotValidClick = false;
          playClick.clickableObjects = eval(playButton)
          ;// make sure the mouse's clickable objects are an array
          if (!Array.isArray(playClick.clickableObjects)) {
              playClick.clickableObjects = [playClick.clickableObjects];
          }
          // iterate through clickable objects and check each
          for (const obj of playClick.clickableObjects) {
              if (obj.contains(playClick)) {
                  gotValidClick = true;
                  playClick.clicked_name.push(obj.name);
              }
          }
          // check if the mouse was inside our 'clickable' objects
          gotValidClick = false;
          playClick.clickableObjects = eval(playButton)
          ;// make sure the mouse's clickable objects are an array
          if (!Array.isArray(playClick.clickableObjects)) {
              playClick.clickableObjects = [playClick.clickableObjects];
          }
          // iterate through clickable objects and check each
          for (const obj of playClick.clickableObjects) {
              if (obj.contains(playClick)) {
                  gotValidClick = true;
                  playClick.clicked_name.push(obj.name);
              }
          }
          if (gotValidClick === true) { // end routine on response
            continueRoutine = false;
          }
        }
      }
    }
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    IntroductionComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function IntroductionRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'Introduction' ---
    IntroductionComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('Introduction.stopped', globalClock.getTime());
    // store data for psychoJS.experiment (ExperimentHandler)
    // the Routine "Introduction" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var IntroductionButtonPressedMaxDurationReached;
var IntroductionButtonPressedMaxDuration;
var IntroductionButtonPressedComponents;
function IntroductionButtonPressedRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'IntroductionButtonPressed' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    IntroductionButtonPressedClock.reset(routineTimer.getTime());
    routineTimer.add(0.150000);
    IntroductionButtonPressedMaxDurationReached = false;
    // update component parameters for each repeat
    playTextBlock_2.setText(playText);
    psychoJS.experiment.addData('IntroductionButtonPressed.started', globalClock.getTime());
    IntroductionButtonPressedMaxDuration = null
    // keep track of which components have finished
    IntroductionButtonPressedComponents = [];
    IntroductionButtonPressedComponents.push(titleScreen_2);
    IntroductionButtonPressedComponents.push(playButton_2);
    IntroductionButtonPressedComponents.push(playTextBlock_2);
    
    IntroductionButtonPressedComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function IntroductionButtonPressedRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'IntroductionButtonPressed' ---
    // get current time
    t = IntroductionButtonPressedClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *titleScreen_2* updates
    if (t >= 0.0 && titleScreen_2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      titleScreen_2.tStart = t;  // (not accounting for frame time here)
      titleScreen_2.frameNStart = frameN;  // exact frame index
      
      titleScreen_2.setAutoDraw(true);
    }
    
    
    // if titleScreen_2 is active this frame...
    if (titleScreen_2.status === PsychoJS.Status.STARTED) {
    }
    
    frameRemains = 0.15 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if ((titleScreen_2.status === PsychoJS.Status.STARTED || titleScreen_2.status === PsychoJS.Status.FINISHED) && t >= frameRemains) {
      // keep track of stop time/frame for later
      titleScreen_2.tStop = t;  // not accounting for scr refresh
      titleScreen_2.frameNStop = frameN;  // exact frame index
      // update status
      titleScreen_2.status = PsychoJS.Status.FINISHED;
      titleScreen_2.setAutoDraw(false);
    }
    
    
    // *playButton_2* updates
    if (t >= 0.0 && playButton_2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      playButton_2.tStart = t;  // (not accounting for frame time here)
      playButton_2.frameNStart = frameN;  // exact frame index
      
      playButton_2.setAutoDraw(true);
    }
    
    
    // if playButton_2 is active this frame...
    if (playButton_2.status === PsychoJS.Status.STARTED) {
    }
    
    frameRemains = 0.15 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if ((playButton_2.status === PsychoJS.Status.STARTED || playButton_2.status === PsychoJS.Status.FINISHED) && t >= frameRemains) {
      // keep track of stop time/frame for later
      playButton_2.tStop = t;  // not accounting for scr refresh
      playButton_2.frameNStop = frameN;  // exact frame index
      // update status
      playButton_2.status = PsychoJS.Status.FINISHED;
      playButton_2.setAutoDraw(false);
    }
    
    
    // *playTextBlock_2* updates
    if (t >= 0.0 && playTextBlock_2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      playTextBlock_2.tStart = t;  // (not accounting for frame time here)
      playTextBlock_2.frameNStart = frameN;  // exact frame index
      
      playTextBlock_2.setAutoDraw(true);
    }
    
    
    // if playTextBlock_2 is active this frame...
    if (playTextBlock_2.status === PsychoJS.Status.STARTED) {
    }
    
    frameRemains = 0.15 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if ((playTextBlock_2.status === PsychoJS.Status.STARTED || playTextBlock_2.status === PsychoJS.Status.FINISHED) && t >= frameRemains) {
      // keep track of stop time/frame for later
      playTextBlock_2.tStop = t;  // not accounting for scr refresh
      playTextBlock_2.frameNStop = frameN;  // exact frame index
      // update status
      playTextBlock_2.status = PsychoJS.Status.FINISHED;
      playTextBlock_2.setAutoDraw(false);
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    IntroductionButtonPressedComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine && routineTimer.getTime() > 0) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function IntroductionButtonPressedRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'IntroductionButtonPressed' ---
    IntroductionButtonPressedComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('IntroductionButtonPressed.stopped', globalClock.getTime());
    if (routineForceEnded) {
        routineTimer.reset();} else if (IntroductionButtonPressedMaxDurationReached) {
        IntroductionButtonPressedClock.add(IntroductionButtonPressedMaxDuration);
    } else {
        IntroductionButtonPressedClock.add(0.150000);
    }
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var beginningScreenMaxDurationReached;
var beginningScreenMaxDuration;
var beginningScreenComponents;
function beginningScreenRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'beginningScreen' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    beginningScreenClock.reset(routineTimer.getTime());
    routineTimer.add(1.000000);
    beginningScreenMaxDurationReached = false;
    // update component parameters for each repeat
    emptyBackground_4.setImage('resources/alternative_screen2.png');
    languageText_4.setText(beginningStatement);
    psychoJS.experiment.addData('beginningScreen.started', globalClock.getTime());
    beginningScreenMaxDuration = null
    // keep track of which components have finished
    beginningScreenComponents = [];
    beginningScreenComponents.push(emptyBackground_4);
    beginningScreenComponents.push(languageText_4);
    
    beginningScreenComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function beginningScreenRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'beginningScreen' ---
    // get current time
    t = beginningScreenClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *emptyBackground_4* updates
    if (t >= 0.0 && emptyBackground_4.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      emptyBackground_4.tStart = t;  // (not accounting for frame time here)
      emptyBackground_4.frameNStart = frameN;  // exact frame index
      
      emptyBackground_4.setAutoDraw(true);
    }
    
    
    // if emptyBackground_4 is active this frame...
    if (emptyBackground_4.status === PsychoJS.Status.STARTED) {
    }
    
    frameRemains = 0.0 + 1 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (emptyBackground_4.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      // keep track of stop time/frame for later
      emptyBackground_4.tStop = t;  // not accounting for scr refresh
      emptyBackground_4.frameNStop = frameN;  // exact frame index
      // update status
      emptyBackground_4.status = PsychoJS.Status.FINISHED;
      emptyBackground_4.setAutoDraw(false);
    }
    
    
    // *languageText_4* updates
    if (t >= 0.0 && languageText_4.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      languageText_4.tStart = t;  // (not accounting for frame time here)
      languageText_4.frameNStart = frameN;  // exact frame index
      
      languageText_4.setAutoDraw(true);
    }
    
    
    // if languageText_4 is active this frame...
    if (languageText_4.status === PsychoJS.Status.STARTED) {
    }
    
    frameRemains = 0.0 + 1 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (languageText_4.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      // keep track of stop time/frame for later
      languageText_4.tStop = t;  // not accounting for scr refresh
      languageText_4.frameNStop = frameN;  // exact frame index
      // update status
      languageText_4.status = PsychoJS.Status.FINISHED;
      languageText_4.setAutoDraw(false);
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    beginningScreenComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine && routineTimer.getTime() > 0) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function beginningScreenRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'beginningScreen' ---
    beginningScreenComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('beginningScreen.stopped', globalClock.getTime());
    if (routineForceEnded) {
        routineTimer.reset();} else if (beginningScreenMaxDurationReached) {
        beginningScreenClock.add(beginningScreenMaxDuration);
    } else {
        beginningScreenClock.add(1.000000);
    }
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var SetupTheSceneMaxDurationReached;
var backgroundPath;
var leftNotepadPos;
var rightNotepadPos;
var leftNotepadSize;
var rightNotepadSize;
var SetupTheSceneMaxDuration;
var SetupTheSceneComponents;
function SetupTheSceneRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'SetupTheScene' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    SetupTheSceneClock.reset();
    routineTimer.reset();
    SetupTheSceneMaxDurationReached = false;
    // update component parameters for each repeat
    // Run 'Begin Routine' code from LabSceneSetupCode
    //set background image path for the current session
    if (session_n < 31){
        backgroundPath = ("resources/lab_background_" + session_n + ".png").toString();
    }
    else{
        backgroundPath = ("resources/space_background_" + (session_n-30) + ".png").toString();
    }
    
    if (currentStimulusType === 'pathogen') {
        leftNotepadPos=[-0.4, 0];
        rightNotepadPos=[0.4, 0];
        
        leftNotepadSize=[0.315, 0.35];
        rightNotepadSize=[0.315, 0.35];
    }
    
    else{
        leftNotepadPos=[-0.35, -0.10];
        rightNotepadPos=[0.35, -0.10];
        
        leftNotepadSize=[0.20,0.28];
        rightNotepadSize=[0.20,0.28];
    }
    
    backgroundImage.setImage(backgroundPath);
    leftNotepad.setPos(leftNotepadPos);
    leftNotepad.setSize(leftNotepadSize);
    leftNotepad.setImage(currentNotepadImage);
    rightNotepad.setPos(rightNotepadPos);
    rightNotepad.setSize(rightNotepadSize);
    rightNotepad.setImage(currentNotepadImage);
    scoreboardImage.setImage(currentScoreboardImage);
    psychoJS.experiment.addData('SetupTheScene.started', globalClock.getTime());
    SetupTheSceneMaxDuration = null
    // keep track of which components have finished
    SetupTheSceneComponents = [];
    SetupTheSceneComponents.push(backgroundImage);
    SetupTheSceneComponents.push(leftNotepad);
    SetupTheSceneComponents.push(rightNotepad);
    SetupTheSceneComponents.push(scoreboardImage);
    
    SetupTheSceneComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function SetupTheSceneRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'SetupTheScene' ---
    // get current time
    t = SetupTheSceneClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *backgroundImage* updates
    if (t >= 0 && backgroundImage.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      backgroundImage.tStart = t;  // (not accounting for frame time here)
      backgroundImage.frameNStart = frameN;  // exact frame index
      
      backgroundImage.setAutoDraw(true);
    }
    
    
    // if backgroundImage is active this frame...
    if (backgroundImage.status === PsychoJS.Status.STARTED) {
    }
    
    frameRemains = 0 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if ((backgroundImage.status === PsychoJS.Status.STARTED || backgroundImage.status === PsychoJS.Status.FINISHED) && t >= frameRemains) {
      // keep track of stop time/frame for later
      backgroundImage.tStop = t;  // not accounting for scr refresh
      backgroundImage.frameNStop = frameN;  // exact frame index
      // update status
      backgroundImage.status = PsychoJS.Status.FINISHED;
      backgroundImage.setAutoDraw(false);
    }
    
    
    // *leftNotepad* updates
    if (t >= 0.0 && leftNotepad.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      leftNotepad.tStart = t;  // (not accounting for frame time here)
      leftNotepad.frameNStart = frameN;  // exact frame index
      
      leftNotepad.setAutoDraw(true);
    }
    
    
    // if leftNotepad is active this frame...
    if (leftNotepad.status === PsychoJS.Status.STARTED) {
    }
    
    frameRemains = 0.0 + 0 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (leftNotepad.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      // keep track of stop time/frame for later
      leftNotepad.tStop = t;  // not accounting for scr refresh
      leftNotepad.frameNStop = frameN;  // exact frame index
      // update status
      leftNotepad.status = PsychoJS.Status.FINISHED;
      leftNotepad.setAutoDraw(false);
    }
    
    
    // *rightNotepad* updates
    if (t >= 0.0 && rightNotepad.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      rightNotepad.tStart = t;  // (not accounting for frame time here)
      rightNotepad.frameNStart = frameN;  // exact frame index
      
      rightNotepad.setAutoDraw(true);
    }
    
    
    // if rightNotepad is active this frame...
    if (rightNotepad.status === PsychoJS.Status.STARTED) {
    }
    
    frameRemains = 0.0 + 0 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (rightNotepad.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      // keep track of stop time/frame for later
      rightNotepad.tStop = t;  // not accounting for scr refresh
      rightNotepad.frameNStop = frameN;  // exact frame index
      // update status
      rightNotepad.status = PsychoJS.Status.FINISHED;
      rightNotepad.setAutoDraw(false);
    }
    
    
    // *scoreboardImage* updates
    if (t >= 0.0 && scoreboardImage.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      scoreboardImage.tStart = t;  // (not accounting for frame time here)
      scoreboardImage.frameNStart = frameN;  // exact frame index
      
      scoreboardImage.setAutoDraw(true);
    }
    
    
    // if scoreboardImage is active this frame...
    if (scoreboardImage.status === PsychoJS.Status.STARTED) {
    }
    
    frameRemains = 0.0 + 0 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (scoreboardImage.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      // keep track of stop time/frame for later
      scoreboardImage.tStop = t;  // not accounting for scr refresh
      scoreboardImage.frameNStop = frameN;  // exact frame index
      // update status
      scoreboardImage.status = PsychoJS.Status.FINISHED;
      scoreboardImage.setAutoDraw(false);
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    SetupTheSceneComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function SetupTheSceneRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'SetupTheScene' ---
    SetupTheSceneComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('SetupTheScene.stopped', globalClock.getTime());
    // Run 'End Routine' code from LabSceneSetupCode
    //automatically renew scene images at the start of each routine
    backgroundImage.setAutoDraw(true);
    leftNotepad.setAutoDraw(true);
    rightNotepad.setAutoDraw(true);
    scoreboardImage.setAutoDraw(true);
    
    // the Routine "SetupTheScene" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var trialSetupMaxDurationReached;
var leftSyringePos;
var rightSyringePos;
var leftNoteTextPos;
var rightNoteTextPos;
var leftLabFeedbackPos;
var rightLabFeedbackPos;
var leftSyringeSize;
var rightSyringeSize;
var leftNoteTextSize;
var rightNoteTextSize;
var leftLabFeedbackSize;
var rightLabFeedbackSize;
var rewardBgColor;
var leftCuredInt;
var rightCuredInt;
var leftCuredNum;
var rightCuredNum;
var correctCure;
var leftFeedbackImage;
var rightFeedbackImage;
var currentCorrectCure;
var previousCorrectCure;
var leftProbability;
var rightProbability;
var scoreBoardText;
var _keyChoice_allKeys;
var trialSetupMaxDuration;
var trialSetupComponents;
function trialSetupRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'trialSetup' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    trialSetupClock.reset();
    routineTimer.reset();
    trialSetupMaxDurationReached = false;
    // update component parameters for each repeat
    // Run 'Begin Routine' code from TrialSetupCode
    if(currentStimulusType === 'pathogen'){
        leftSyringePos = [-0.4, -0.2];
        rightSyringePos = [0.4, -0.2];
        leftNoteTextPos = [-0.386, 0.05];
        rightNoteTextPos = [0.42, 0.05];
        leftLabFeedbackPos = [-0.386, -.03];
        rightLabFeedbackPos = [0.42, -.03];
            
        leftSyringeSize = [0.25, 0.25];
        rightSyringeSize = [0.25, 0.25];
        leftNoteTextSize = [1, 1];
        rightNoteTextSize = [1, 1];
        leftLabFeedbackSize = [0.09, 0.09];
        rightLabFeedbackSize = [0.09, 0.09];
    }
    else{
        leftSyringePos = [-0.35, 0.13];
        rightSyringePos = [0.35, 0.13];
        leftNoteTextPos = [-0.35, -0.10];
        rightNoteTextPos = [0.35, -0.10];
        leftLabFeedbackPos = [-0.35, -0.19];
        rightLabFeedbackPos = [0.35, -0.19];
        
        leftSyringeSize = [0.4, 0.4];
        rightSyringeSize = [0.4, 0.4];
        leftNoteTextSize = [0.8, 0.8];
        rightNoteTextSize = [0.8, 0.8];
        rightLabFeedbackSize = [0.07, 0.07];
        leftLabFeedbackSize = [0.07, 0.07];
    }
    
    if ((currentTrial === 0)) { //for the very first trial
        rewardBgColor = "white"; //background color in circle is white
    } else {//for all other trials
        if(currentStimulusType === 'pathogen'){
             if ((correctCure == "left")) { //if left syringe is correct
                rewardBgColor = leftSyringeColor; //set background color to color of left syringe
            }else{
                if ((correctCure == "right")) { //if right syringe is correct
                    rewardBgColor = rightSyringeColor; //set background color to color of right syringe
                }  
            }
        }else{
            if ((correctCure == "left")) { //if left planet is correct
                    rewardBgColor = leftPlanetColor; //set background color to color of left planet
                }else{
                    if ((correctCure == "right")) { //if right syringe is correct
                        rewardBgColor = rightPlanetColor; //set background color to color of right planet
                }  
            }
        }  
    }
    
    
    //choose random numbers for how many people would be cured on either side
    leftCuredInt = Number.parseInt(Math.random() * (99 - 1) + 1); //min 1, max 99
    rightCuredInt = Number.parseInt((100 - leftCuredInt)); //set right side based on left side, together = 100
    //generate strings to display the numbers on the notepads
    leftCuredNum = leftCuredInt.toString();
    rightCuredNum = (100 - leftCuredInt).toString();
    
    //choose the correct cure based on the calculated probabilities
    correctCure = weighted_random(["left", "right"], [allProbabilities[currentTrial], antiProbabilities[currentTrial]]);
    
    if(currentStimulusType === 'pathogen'){
        if ((correctCure === "left")) { //if the left syringe is correct
        //set feedback images accordingly
        leftFeedbackImage = "resources/correct.png";
        rightFeedbackImage = "resources/wrong.png";
        } else { //vice versa
            leftFeedbackImage = "resources/wrong.png";
            rightFeedbackImage = "resources/correct.png";
            correctColor = rightSyringeColor;
        }
    }
    else{
        if ((correctCure === "left")) { //if the left syringe is correct
        //set feedback images accordingly
        leftFeedbackImage = "resources/correct.png";
        rightFeedbackImage = "resources/wrong.png";
        } else { //vice versa
            leftFeedbackImage = "resources/wrong.png";
            rightFeedbackImage = "resources/correct.png";
            correctColor = rightPlanetColor;
        }
    }
    
    correctChoicesList.push(correctCure); //add the current correct choice
    currentCorrectCure = correctChoicesList[currentTrial];
    if ((currentTrial !== 0)) { //for all trials except the first one
        previousCorrectCure = correctChoicesList[(currentTrial - 1)]; //take previous correct cure from list
    } 
    
    leftProbability = util.round(allProbabilities[currentTrial], 2); 
    rightProbability = util.round(antiProbabilities[currentTrial], 2);
    
    currentTrial = (currentTrial + 1); //increase trial number for next trial
    //set scoreboard text based on level, round, and score
    scoreBoardText = (score_text + score_n.toString() + "\n" + round_text1 + round_n.toString() + round_text2 + "\n" + level_text + session_n.toString()).toString();
    rewardBackgroundCircle.setFillColor(new util.Color(rewardBgColor));
    leftSyringe.setPos(leftSyringePos);
    leftSyringe.setSize(leftSyringeSize);
    leftSyringe.setImage(leftFullSyringeImage);
    rightSyringe.setPos(rightSyringePos);
    rightSyringe.setSize(rightSyringeSize);
    rightSyringe.setImage(rightFullSyringeImage);
    leftNoteText.setPos(leftNoteTextPos);
    leftNoteText.setSize(leftNoteTextSize);
    leftNoteText.setText(leftCuredNum);
    rightNoteText.setPos(rightNoteTextPos);
    rightNoteText.setSize(rightNoteTextSize);
    rightNoteText.setText(rightCuredNum);
    scoreBoardTextbox.setText(scoreBoardText);
    // setup some python lists for storing info about the syringeChoice
    // current position of the mouse:
    syringeChoice.x = [];
    syringeChoice.y = [];
    syringeChoice.leftButton = [];
    syringeChoice.midButton = [];
    syringeChoice.rightButton = [];
    syringeChoice.time = [];
    syringeChoice.clicked_name = [];
    gotValidClick = false; // until a click is received
    keyChoice.keys = undefined;
    keyChoice.rt = undefined;
    _keyChoice_allKeys = [];
    psychoJS.experiment.addData('trialSetup.started', globalClock.getTime());
    trialSetupMaxDuration = null
    // keep track of which components have finished
    trialSetupComponents = [];
    trialSetupComponents.push(rewardBackgroundCircle);
    trialSetupComponents.push(leftSyringe);
    trialSetupComponents.push(rightSyringe);
    trialSetupComponents.push(leftNoteText);
    trialSetupComponents.push(rightNoteText);
    trialSetupComponents.push(scoreBoardTextbox);
    trialSetupComponents.push(syringeChoice);
    trialSetupComponents.push(keyChoice);
    
    trialSetupComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function trialSetupRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'trialSetup' ---
    // get current time
    t = trialSetupClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *rewardBackgroundCircle* updates
    if (t >= 0.0 && rewardBackgroundCircle.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      rewardBackgroundCircle.tStart = t;  // (not accounting for frame time here)
      rewardBackgroundCircle.frameNStart = frameN;  // exact frame index
      
      rewardBackgroundCircle.setAutoDraw(true);
    }
    
    
    // if rewardBackgroundCircle is active this frame...
    if (rewardBackgroundCircle.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *leftSyringe* updates
    if (t >= 0.0 && leftSyringe.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      leftSyringe.tStart = t;  // (not accounting for frame time here)
      leftSyringe.frameNStart = frameN;  // exact frame index
      
      leftSyringe.setAutoDraw(true);
    }
    
    
    // if leftSyringe is active this frame...
    if (leftSyringe.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *rightSyringe* updates
    if (t >= 0.0 && rightSyringe.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      rightSyringe.tStart = t;  // (not accounting for frame time here)
      rightSyringe.frameNStart = frameN;  // exact frame index
      
      rightSyringe.setAutoDraw(true);
    }
    
    
    // if rightSyringe is active this frame...
    if (rightSyringe.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *leftNoteText* updates
    if (t >= 0.0 && leftNoteText.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      leftNoteText.tStart = t;  // (not accounting for frame time here)
      leftNoteText.frameNStart = frameN;  // exact frame index
      
      leftNoteText.setAutoDraw(true);
    }
    
    
    // if leftNoteText is active this frame...
    if (leftNoteText.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *rightNoteText* updates
    if (t >= 0.0 && rightNoteText.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      rightNoteText.tStart = t;  // (not accounting for frame time here)
      rightNoteText.frameNStart = frameN;  // exact frame index
      
      rightNoteText.setAutoDraw(true);
    }
    
    
    // if rightNoteText is active this frame...
    if (rightNoteText.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *scoreBoardTextbox* updates
    if (t >= 0.0 && scoreBoardTextbox.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      scoreBoardTextbox.tStart = t;  // (not accounting for frame time here)
      scoreBoardTextbox.frameNStart = frameN;  // exact frame index
      
      scoreBoardTextbox.setAutoDraw(true);
    }
    
    
    // if scoreBoardTextbox is active this frame...
    if (scoreBoardTextbox.status === PsychoJS.Status.STARTED) {
    }
    
    // *syringeChoice* updates
    if ((cond_touch) && syringeChoice.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      syringeChoice.tStart = t;  // (not accounting for frame time here)
      syringeChoice.frameNStart = frameN;  // exact frame index
      
      syringeChoice.status = PsychoJS.Status.STARTED;
      syringeChoice.mouseClock.reset();
      prevButtonState = syringeChoice.getPressed();  // if button is down already this ISN'T a new click
    }
    
    // if syringeChoice is active this frame...
    if (syringeChoice.status === PsychoJS.Status.STARTED) {
      _mouseButtons = syringeChoice.getPressed();
      if (!_mouseButtons.every( (e,i,) => (e == prevButtonState[i]) )) { // button state changed?
        prevButtonState = _mouseButtons;
        if (_mouseButtons.reduce( (e, acc) => (e+acc) ) > 0) { // state changed to a new click
          // check if the mouse was inside our 'clickable' objects
          gotValidClick = false;
          syringeChoice.clickableObjects = eval([leftSyringe, rightSyringe])
          ;// make sure the mouse's clickable objects are an array
          if (!Array.isArray(syringeChoice.clickableObjects)) {
              syringeChoice.clickableObjects = [syringeChoice.clickableObjects];
          }
          // iterate through clickable objects and check each
          for (const obj of syringeChoice.clickableObjects) {
              if (obj.contains(syringeChoice)) {
                  gotValidClick = true;
                  syringeChoice.clicked_name.push(obj.name);
              }
          }
          // check if the mouse was inside our 'clickable' objects
          gotValidClick = false;
          syringeChoice.clickableObjects = eval([leftSyringe, rightSyringe])
          ;// make sure the mouse's clickable objects are an array
          if (!Array.isArray(syringeChoice.clickableObjects)) {
              syringeChoice.clickableObjects = [syringeChoice.clickableObjects];
          }
          // iterate through clickable objects and check each
          for (const obj of syringeChoice.clickableObjects) {
              if (obj.contains(syringeChoice)) {
                  gotValidClick = true;
                  syringeChoice.clicked_name.push(obj.name);
              }
          }
          if (gotValidClick === true) { 
            _mouseXYs = syringeChoice.getPos();
            syringeChoice.x.push(_mouseXYs[0]);
            syringeChoice.y.push(_mouseXYs[1]);
            syringeChoice.leftButton.push(_mouseButtons[0]);
            syringeChoice.midButton.push(_mouseButtons[1]);
            syringeChoice.rightButton.push(_mouseButtons[2]);
            syringeChoice.time.push(syringeChoice.mouseClock.getTime());
          }
          if (gotValidClick === true) { // end routine on response
            continueRoutine = false;
          }
        }
      }
    }
    
    // *keyChoice* updates
    if ((cond_key) && keyChoice.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      keyChoice.tStart = t;  // (not accounting for frame time here)
      keyChoice.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { keyChoice.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { keyChoice.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { keyChoice.clearEvents(); });
    }
    
    // if keyChoice is active this frame...
    if (keyChoice.status === PsychoJS.Status.STARTED) {
      let theseKeys = keyChoice.getKeys({
        keyList: typeof ['left','right'] === 'string' ? [['left','right']] : ['left','right'], 
        waitRelease: false
      });
      _keyChoice_allKeys = _keyChoice_allKeys.concat(theseKeys);
      if (_keyChoice_allKeys.length > 0) {
        keyChoice.keys = _keyChoice_allKeys[_keyChoice_allKeys.length - 1].name;  // just the last key pressed
        keyChoice.rt = _keyChoice_allKeys[_keyChoice_allKeys.length - 1].rt;
        keyChoice.duration = _keyChoice_allKeys[_keyChoice_allKeys.length - 1].duration;
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    trialSetupComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function trialSetupRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'trialSetup' ---
    trialSetupComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('trialSetup.stopped', globalClock.getTime());
    // Run 'End Routine' code from TrialSetupCode
    //automatically renew background circle and reward images
    rewardBackgroundCircle.setAutoDraw(true);
    
    // store data for psychoJS.experiment (ExperimentHandler)
    psychoJS.experiment.addData('syringeChoice.x', syringeChoice.x);
    psychoJS.experiment.addData('syringeChoice.y', syringeChoice.y);
    psychoJS.experiment.addData('syringeChoice.leftButton', syringeChoice.leftButton);
    psychoJS.experiment.addData('syringeChoice.midButton', syringeChoice.midButton);
    psychoJS.experiment.addData('syringeChoice.rightButton', syringeChoice.rightButton);
    psychoJS.experiment.addData('syringeChoice.time', syringeChoice.time);
    psychoJS.experiment.addData('syringeChoice.clicked_name', syringeChoice.clicked_name);
    
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(keyChoice.corr, level);
    }
    psychoJS.experiment.addData('keyChoice.keys', keyChoice.keys);
    if (typeof keyChoice.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('keyChoice.rt', keyChoice.rt);
        psychoJS.experiment.addData('keyChoice.duration', keyChoice.duration);
        routineTimer.reset();
        }
    
    keyChoice.stop();
    // the Routine "trialSetup" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var trialFeedbackMaxDurationReached;
var choice_name;
var leftSyringe_clicked;
var rightSyringe_clicked;
var trialFeedbackMaxDuration;
var trialFeedbackComponents;
function trialFeedbackRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'trialFeedback' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    trialFeedbackClock.reset();
    routineTimer.reset();
    trialFeedbackMaxDurationReached = false;
    // update component parameters for each repeat
    if(currentStimulusType === 'pathogen'){
        leftSyringePos = [-0.4, -0.2];
        rightSyringePos = [0.4, -0.2];
        leftNoteTextPos = [-0.386, 0.05];
        rightNoteTextPos = [0.42, 0.05];
        leftLabFeedbackPos = [-0.386, -0.03];
        rightLabFeedbackPos = [0.42, -0.03];
            
        leftSyringeSize = [0.25, 0.25];
        rightSyringeSize = [0.25, 0.25];
        leftNoteTextSize = [1, 1];
        rightNoteTextSize = [1, 1];
        leftLabFeedbackSize = [0.09, 0.09];
        rightLabFeedbackSize = [0.09, 0.09];
    }
    else{
        leftSyringePos = [-0.35, 0.13];
        rightSyringePos = [0.35, 0.13];
        leftNoteTextPos = [-0.35, -0.10];
        rightNoteTextPos = [0.35, -0.10];
        leftLabFeedbackPos = [-0.35, -0.19];
        rightLabFeedbackPos = [0.35, -0.19];
        
        leftSyringeSize = [0.4, 0.4];
        rightSyringeSize = [0.4, 0.4];
        leftNoteTextSize = [0.8, 0.8];
        rightNoteTextSize = [0.8, 0.8];
        rightLabFeedbackSize = [0.07, 0.07];
        leftLabFeedbackSize = [0.07, 0.07];
    }
    
    // test at the first trial which controls the participants uses and disable the other one
    if(round_n === 1) { 
        if(keyChoice.keys === undefined) { // mouse was used
            cond_key = false;
        } if(syringeChoice.clicked_name.length === 0) { // keys have been used
            cond_touch = false;
        }
    }
    
    // Get reaction "left" or "right" (identify the side)
    if(cond_touch){
        if ((syringeChoice.clicked_name.slice((- 1))[0] === "leftSyringe")) {   
            choice_name = "left";
        } else if (syringeChoice.clicked_name.slice((- 1))[0] === "rightSyringe") {
            choice_name = "right";
        }
    } else {
        choice_name = keyChoice.keys;
    }
    
    // set the images for the syringes, one is empty now
    if(currentStimulusType === 'pathogen'){
        if (choice_name === "left") { 
        leftSyringe_clicked = leftEmptySyringeImage; 
        rightSyringe_clicked = rightFullSyringeImage;
    } else if (choice_name === "right") {
        leftSyringe_clicked = leftFullSyringeImage; 
        rightSyringe_clicked = rightEmptySyringeImage;
    }
    }else{
        if (choice_name === "left") { 
            leftSyringe_clicked = leftEmptySyringeImage; 
            rightSyringe_clicked = rightFullSyringeImage;
        } else if (choice_name === "right") {
            leftSyringe_clicked = leftFullSyringeImage; 
            rightSyringe_clicked = rightEmptySyringeImage;
        }
    }
    
    console.log(choice_name);
    
    //if ((syringeChoice.clicked_name.slice((- 1))[0] === "leftSyringe")) { //if player chose the correct syringe
    //    leftSyringe_clicked = leftEmptySyringeImage; 
    //    rightSyringe_clicked = rightFullSyringeImage;
    //} else if (syringeChoice.clicked_name.slice((- 1))[0] === "rightSyringe") {
    //    leftSyringe_clicked = leftFullSyringeImage; 
    //    rightSyringe_clicked = rightEmptySyringeImage;
    //}
    
    
    
    
    
    rewardBackgroundCircle_2.setFillColor(new util.Color(rewardBgColor));
    leftSyringe_2.setPos(leftSyringePos);
    leftSyringe_2.setSize(leftSyringeSize);
    leftSyringe_2.setImage(leftSyringe_clicked);
    rightSyringe_2.setPos(rightSyringePos);
    rightSyringe_2.setSize(rightSyringeSize);
    rightSyringe_2.setImage(rightSyringe_clicked);
    leftNoteText_2.setColor(new util.Color('black'));
    leftNoteText_2.setText(leftCuredNum);
    rightNoteText_2.setColor(new util.Color('black'));
    rightNoteText_2.setText(rightCuredNum);
    scoreBoardTextbox_2.setText(scoreBoardText);
    leftLabFeedback_2.setPos(leftLabFeedbackPos);
    leftLabFeedback_2.setSize(leftLabFeedbackSize);
    leftLabFeedback_2.setImage(leftFeedbackImage);
    rightLabFeedback_2.setPos(rightLabFeedbackPos);
    rightLabFeedback_2.setSize(rightLabFeedbackSize);
    rightLabFeedback_2.setImage(rightFeedbackImage);
    psychoJS.experiment.addData('trialFeedback.started', globalClock.getTime());
    trialFeedbackMaxDuration = null
    // keep track of which components have finished
    trialFeedbackComponents = [];
    trialFeedbackComponents.push(rewardBackgroundCircle_2);
    trialFeedbackComponents.push(leftSyringe_2);
    trialFeedbackComponents.push(rightSyringe_2);
    trialFeedbackComponents.push(leftNoteText_2);
    trialFeedbackComponents.push(rightNoteText_2);
    trialFeedbackComponents.push(scoreBoardTextbox_2);
    trialFeedbackComponents.push(leftLabFeedback_2);
    trialFeedbackComponents.push(rightLabFeedback_2);
    
    trialFeedbackComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function trialFeedbackRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'trialFeedback' ---
    // get current time
    t = trialFeedbackClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *rewardBackgroundCircle_2* updates
    if (t >= 0.0 && rewardBackgroundCircle_2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      rewardBackgroundCircle_2.tStart = t;  // (not accounting for frame time here)
      rewardBackgroundCircle_2.frameNStart = frameN;  // exact frame index
      
      rewardBackgroundCircle_2.setAutoDraw(true);
    }
    
    
    // if rewardBackgroundCircle_2 is active this frame...
    if (rewardBackgroundCircle_2.status === PsychoJS.Status.STARTED) {
    }
    
    frameRemains = 0.0 + 0 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (rewardBackgroundCircle_2.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      // keep track of stop time/frame for later
      rewardBackgroundCircle_2.tStop = t;  // not accounting for scr refresh
      rewardBackgroundCircle_2.frameNStop = frameN;  // exact frame index
      // update status
      rewardBackgroundCircle_2.status = PsychoJS.Status.FINISHED;
      rewardBackgroundCircle_2.setAutoDraw(false);
    }
    
    
    // *leftSyringe_2* updates
    if (t >= 0.0 && leftSyringe_2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      leftSyringe_2.tStart = t;  // (not accounting for frame time here)
      leftSyringe_2.frameNStart = frameN;  // exact frame index
      
      leftSyringe_2.setAutoDraw(true);
    }
    
    
    // if leftSyringe_2 is active this frame...
    if (leftSyringe_2.status === PsychoJS.Status.STARTED) {
    }
    
    frameRemains = 0.0 + 0 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (leftSyringe_2.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      // keep track of stop time/frame for later
      leftSyringe_2.tStop = t;  // not accounting for scr refresh
      leftSyringe_2.frameNStop = frameN;  // exact frame index
      // update status
      leftSyringe_2.status = PsychoJS.Status.FINISHED;
      leftSyringe_2.setAutoDraw(false);
    }
    
    
    // *rightSyringe_2* updates
    if (t >= 0.0 && rightSyringe_2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      rightSyringe_2.tStart = t;  // (not accounting for frame time here)
      rightSyringe_2.frameNStart = frameN;  // exact frame index
      
      rightSyringe_2.setAutoDraw(true);
    }
    
    
    // if rightSyringe_2 is active this frame...
    if (rightSyringe_2.status === PsychoJS.Status.STARTED) {
    }
    
    frameRemains = 0.0 + 0 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (rightSyringe_2.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      // keep track of stop time/frame for later
      rightSyringe_2.tStop = t;  // not accounting for scr refresh
      rightSyringe_2.frameNStop = frameN;  // exact frame index
      // update status
      rightSyringe_2.status = PsychoJS.Status.FINISHED;
      rightSyringe_2.setAutoDraw(false);
    }
    
    
    // *leftNoteText_2* updates
    if (t >= 0.0 && leftNoteText_2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      leftNoteText_2.tStart = t;  // (not accounting for frame time here)
      leftNoteText_2.frameNStart = frameN;  // exact frame index
      
      leftNoteText_2.setAutoDraw(true);
    }
    
    
    // if leftNoteText_2 is active this frame...
    if (leftNoteText_2.status === PsychoJS.Status.STARTED) {
    }
    
    frameRemains = 0.0 + 0 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (leftNoteText_2.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      // keep track of stop time/frame for later
      leftNoteText_2.tStop = t;  // not accounting for scr refresh
      leftNoteText_2.frameNStop = frameN;  // exact frame index
      // update status
      leftNoteText_2.status = PsychoJS.Status.FINISHED;
      leftNoteText_2.setAutoDraw(false);
    }
    
    
    // *rightNoteText_2* updates
    if (t >= 0.0 && rightNoteText_2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      rightNoteText_2.tStart = t;  // (not accounting for frame time here)
      rightNoteText_2.frameNStart = frameN;  // exact frame index
      
      rightNoteText_2.setAutoDraw(true);
    }
    
    
    // if rightNoteText_2 is active this frame...
    if (rightNoteText_2.status === PsychoJS.Status.STARTED) {
    }
    
    frameRemains = 0.0 + 0 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (rightNoteText_2.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      // keep track of stop time/frame for later
      rightNoteText_2.tStop = t;  // not accounting for scr refresh
      rightNoteText_2.frameNStop = frameN;  // exact frame index
      // update status
      rightNoteText_2.status = PsychoJS.Status.FINISHED;
      rightNoteText_2.setAutoDraw(false);
    }
    
    
    // *scoreBoardTextbox_2* updates
    if (t >= 0.0 && scoreBoardTextbox_2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      scoreBoardTextbox_2.tStart = t;  // (not accounting for frame time here)
      scoreBoardTextbox_2.frameNStart = frameN;  // exact frame index
      
      scoreBoardTextbox_2.setAutoDraw(true);
    }
    
    
    // if scoreBoardTextbox_2 is active this frame...
    if (scoreBoardTextbox_2.status === PsychoJS.Status.STARTED) {
    }
    
    frameRemains = 0.0 + 0 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (scoreBoardTextbox_2.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      // keep track of stop time/frame for later
      scoreBoardTextbox_2.tStop = t;  // not accounting for scr refresh
      scoreBoardTextbox_2.frameNStop = frameN;  // exact frame index
      // update status
      scoreBoardTextbox_2.status = PsychoJS.Status.FINISHED;
      scoreBoardTextbox_2.setAutoDraw(false);
    }
    
    
    // *leftLabFeedback_2* updates
    if (t >= 0.0 && leftLabFeedback_2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      leftLabFeedback_2.tStart = t;  // (not accounting for frame time here)
      leftLabFeedback_2.frameNStart = frameN;  // exact frame index
      
      leftLabFeedback_2.setAutoDraw(true);
    }
    
    
    // if leftLabFeedback_2 is active this frame...
    if (leftLabFeedback_2.status === PsychoJS.Status.STARTED) {
    }
    
    frameRemains = 0.0 + 0 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (leftLabFeedback_2.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      // keep track of stop time/frame for later
      leftLabFeedback_2.tStop = t;  // not accounting for scr refresh
      leftLabFeedback_2.frameNStop = frameN;  // exact frame index
      // update status
      leftLabFeedback_2.status = PsychoJS.Status.FINISHED;
      leftLabFeedback_2.setAutoDraw(false);
    }
    
    
    // *rightLabFeedback_2* updates
    if (t >= 0.0 && rightLabFeedback_2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      rightLabFeedback_2.tStart = t;  // (not accounting for frame time here)
      rightLabFeedback_2.frameNStart = frameN;  // exact frame index
      
      rightLabFeedback_2.setAutoDraw(true);
    }
    
    
    // if rightLabFeedback_2 is active this frame...
    if (rightLabFeedback_2.status === PsychoJS.Status.STARTED) {
    }
    
    frameRemains = 0.0 + 0 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (rightLabFeedback_2.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      // keep track of stop time/frame for later
      rightLabFeedback_2.tStop = t;  // not accounting for scr refresh
      rightLabFeedback_2.frameNStop = frameN;  // exact frame index
      // update status
      rightLabFeedback_2.status = PsychoJS.Status.FINISHED;
      rightLabFeedback_2.setAutoDraw(false);
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    trialFeedbackComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


var correctlyDone;
var rewardImageSize;
var coinCircleSize;
var circleColor;
function trialFeedbackRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'trialFeedback' ---
    trialFeedbackComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('trialFeedback.stopped', globalClock.getTime());
    // Run 'End Routine' code from getFeedback
    if ((choice_name == correctCure)) { //if player chose the correct syringe
        correctlyDone = 1; //set to 1
        rewardImageSize = (0.1, 0.13);
        coinCircleSize = 0.129;
        circleColor = "white";
    } else {
        correctlyDone = 0; //or 0 if wrong
        rewardImageSize = (0, 0);
        coinCircleSize = 0;
        circleColor = rewardBgColor;
    }
    
    console.log(correctCure);
    console.log(correctlyDone);
    
    //automatically redraw all scene images
    //leftNotepad.setAutoDraw(false);
    //rightNotepad.setAutoDraw(false);
    
    if(currentStimulusType === 'pathogen'){
        if (choice_name === "left") { // feedback only on the chosen side
            leftLabFeedback_2.setAutoDraw(true);
            rightLabFeedback_2.setAutoDraw(false);
            leftSyringe_2.setAutoDraw(true);
        } else if (choice_name === "right") {
            leftLabFeedback_2.setAutoDraw(false);
            rightLabFeedback_2.setAutoDraw(true);
            rightSyringe_2.setAutoDraw(true);
        }
    }
    else{
        if (choice_name === "left") { // feedback only on the chosen side
            leftLabFeedback_2.setAutoDraw(true);
            rightLabFeedback_2.setAutoDraw(false);
            leftSyringe_2.setAutoDraw(true);
        } else if (choice_name === "right") {
            leftLabFeedback_2.setAutoDraw(false);
            rightLabFeedback_2.setAutoDraw(true);
            rightSyringe_2.setAutoDraw(true);
        }
    }
    // the Routine "trialFeedback" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var trialOutputMaxDurationReached;
var leftFeedbackColor;
var rightFeedbackColor;
var feedbackDuration;
var trialOutputMaxDuration;
var trialOutputComponents;
function trialOutputRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'trialOutput' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    trialOutputClock.reset();
    routineTimer.reset();
    trialOutputMaxDurationReached = false;
    // update component parameters for each repeat
    // Run 'Begin Routine' code from code_feedbackColors
    if(currentStimulusType === 'pathogen'){
        leftSyringePos = [-0.4, -0.2];
        rightSyringePos = [0.4, -0.2];
        leftNoteTextPos = [-0.386, 0.05];
        rightNoteTextPos = [0.42, 0.05];
            
        leftSyringeSize = [0.25, 0.25];
        rightSyringeSize = [0.25, 0.25];
        leftNoteTextSize = [1, 1];
        rightNoteTextSize = [1, 1];
        
        leftNotepadPos=[-0.4, 0];
        rightNotepadPos=[0.4, 0];
        
        leftNotepadSize=[0.315, 0.35];
        rightNotepadSize=[0.315, 0.35];
    }
    else{
        leftSyringePos = [-0.35, 0.13];
        rightSyringePos = [0.35, 0.13];
        leftNoteTextPos = [-0.35, -0.10];
        rightNoteTextPos = [0.35, -0.10];
        
        leftSyringeSize = [0.4, 0.4];
        rightSyringeSize = [0.4, 0.4];
        leftNoteTextSize = [0.8, 0.8];
        rightNoteTextSize = [0.8, 0.8];
        
        leftNotepadPos=[-0.35, -0.10];
        rightNotepadPos=[0.35, -0.10];
        leftNotepadSize=[0.20,0.28];
        rightNotepadSize=[0.20,0.28];
    }
    
    if(currentStimulusType === 'pathogen'){
        if ((correctCure === "left")) { //if left syringe was correct
            if ((correctlyDone === 1)) { //and player chose correctly
                leftFeedbackColor = "green"; //set text color of chosen side to green
                rightFeedbackColor = "black"; //right remains black
                score_n = Number.parseInt((score_n + leftCuredInt)); //add number of cured people to score
            } else { //if play chose wrong syringe
                leftFeedbackColor = "black";
                rightFeedbackColor = "red"; //set text color of chosen side to red
                score_n = Number.parseInt((score_n - rightCuredInt)); //substract number of people from score
            }
        } else { //vice verso for the right side
            if ((correctlyDone === 1)) {
                leftFeedbackColor = "black";
                rightFeedbackColor = "green";
                score_n = Number.parseInt((score_n + rightCuredInt));
            } else {
                leftFeedbackColor = "red";
                rightFeedbackColor = "black";
                score_n = Number.parseInt((score_n - leftCuredInt));
            }
        }
    }
    else{
        if ((correctCure === "left")) { //if left syringe was correct
            if ((correctlyDone === 1)) { //and player chose correctly
                leftFeedbackColor = "green"; //set text color of chosen side to green
                rightFeedbackColor = "black"; //right remains black
                score_n = Number.parseInt((score_n + leftCuredInt)); //add number of cured people to score
            } else { //if play chose wrong syringe
                leftFeedbackColor = "black";
                rightFeedbackColor = "red"; //set text color of chosen side to red
                score_n = Number.parseInt((score_n - rightCuredInt)); //substract number of people from score
            }
        } else { //vice verso for the right side
            if ((correctlyDone === 1)) {
                leftFeedbackColor = "black";
                rightFeedbackColor = "green";
                score_n = Number.parseInt((score_n + rightCuredInt));
            } else {
                leftFeedbackColor = "red";
                rightFeedbackColor = "black";
                score_n = Number.parseInt((score_n - leftCuredInt));
                }
            }
    }
    
    
    // update the scoreBoardText
    scoreBoardText = score_text + score_n.toString() + "\n" + round_text1 + round_n.toString() + round_text2 + "\n" + level_text + session_n.toString();
    
    round_n = (round_n + 1); //increase round number for the next round
    
    //automatically draw notepad images
    //leftNotepad.setAutoDraw(true);
    //rightNotepad.setAutoDraw(true);
    //leftSyringe_2.setAutoDraw(true);
    //rightSyringe_2.setAutoDraw(true);
    //rewardBackgroundCircle.setAutoDraw(true);
    
    // define the duration of the feedback for a lab trial
    feedbackDuration = 0.3; // in seconds
    leftNotepad_3.setPos(leftNotepadPos);
    leftNotepad_3.setSize(leftNotepadSize);
    leftNotepad_3.setImage(currentNotepadImage);
    rightNotepad_3.setPos(rightNotepadPos);
    rightNotepad_3.setSize(rightNotepadSize);
    rightNotepad_3.setImage(currentNotepadImage);
    leftSyringe_5.setPos(leftSyringePos);
    leftSyringe_5.setSize(leftSyringeSize);
    leftSyringe_5.setImage(leftSyringe_clicked);
    rightSyringe_5.setPos(rightSyringePos);
    rightSyringe_5.setSize(rightSyringeSize);
    rightSyringe_5.setImage(rightSyringe_clicked);
    coinCircle_3.setFillColor(new util.Color(circleColor));
    coinCircle_3.setSize([coinCircleSize, 0.14]);
    coinCircle_3.setLineColor(new util.Color(circleColor));
    rewardImage_3.setSize(rewardImageSize);
    leftNoteText_4.setColor(new util.Color(leftFeedbackColor));
    leftNoteText_4.setPos(leftNoteTextPos);
    leftNoteText_4.setSize(leftNoteTextSize);
    leftNoteText_4.setText(leftCuredNum);
    rightNoteText_4.setColor(new util.Color(rightFeedbackColor));
    rightNoteText_4.setPos(rightNoteTextPos);
    rightNoteText_4.setSize(rightNoteTextSize);
    rightNoteText_4.setText(rightCuredNum);
    scoreBoardTextbox_5.setText(scoreBoardText);
    psychoJS.experiment.addData('trialOutput.started', globalClock.getTime());
    trialOutputMaxDuration = null
    // keep track of which components have finished
    trialOutputComponents = [];
    trialOutputComponents.push(leftNotepad_3);
    trialOutputComponents.push(rightNotepad_3);
    trialOutputComponents.push(leftSyringe_5);
    trialOutputComponents.push(rightSyringe_5);
    trialOutputComponents.push(coinCircle_3);
    trialOutputComponents.push(rewardImage_3);
    trialOutputComponents.push(leftNoteText_4);
    trialOutputComponents.push(rightNoteText_4);
    trialOutputComponents.push(scoreBoardTextbox_5);
    
    trialOutputComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function trialOutputRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'trialOutput' ---
    // get current time
    t = trialOutputClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *leftNotepad_3* updates
    if (t >= 0.0 && leftNotepad_3.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      leftNotepad_3.tStart = t;  // (not accounting for frame time here)
      leftNotepad_3.frameNStart = frameN;  // exact frame index
      
      leftNotepad_3.setAutoDraw(true);
    }
    
    
    // if leftNotepad_3 is active this frame...
    if (leftNotepad_3.status === PsychoJS.Status.STARTED) {
    }
    
    frameRemains = 0.0 + 0 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (leftNotepad_3.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      // keep track of stop time/frame for later
      leftNotepad_3.tStop = t;  // not accounting for scr refresh
      leftNotepad_3.frameNStop = frameN;  // exact frame index
      // update status
      leftNotepad_3.status = PsychoJS.Status.FINISHED;
      leftNotepad_3.setAutoDraw(false);
    }
    
    
    // *rightNotepad_3* updates
    if (t >= 0.0 && rightNotepad_3.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      rightNotepad_3.tStart = t;  // (not accounting for frame time here)
      rightNotepad_3.frameNStart = frameN;  // exact frame index
      
      rightNotepad_3.setAutoDraw(true);
    }
    
    
    // if rightNotepad_3 is active this frame...
    if (rightNotepad_3.status === PsychoJS.Status.STARTED) {
    }
    
    frameRemains = 0.0 + 0 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (rightNotepad_3.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      // keep track of stop time/frame for later
      rightNotepad_3.tStop = t;  // not accounting for scr refresh
      rightNotepad_3.frameNStop = frameN;  // exact frame index
      // update status
      rightNotepad_3.status = PsychoJS.Status.FINISHED;
      rightNotepad_3.setAutoDraw(false);
    }
    
    
    // *leftSyringe_5* updates
    if (t >= 0.0 && leftSyringe_5.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      leftSyringe_5.tStart = t;  // (not accounting for frame time here)
      leftSyringe_5.frameNStart = frameN;  // exact frame index
      
      leftSyringe_5.setAutoDraw(true);
    }
    
    
    // if leftSyringe_5 is active this frame...
    if (leftSyringe_5.status === PsychoJS.Status.STARTED) {
    }
    
    frameRemains = 0.0 + feedbackDuration - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (leftSyringe_5.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      // keep track of stop time/frame for later
      leftSyringe_5.tStop = t;  // not accounting for scr refresh
      leftSyringe_5.frameNStop = frameN;  // exact frame index
      // update status
      leftSyringe_5.status = PsychoJS.Status.FINISHED;
      leftSyringe_5.setAutoDraw(false);
    }
    
    
    // *rightSyringe_5* updates
    if (t >= 0.0 && rightSyringe_5.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      rightSyringe_5.tStart = t;  // (not accounting for frame time here)
      rightSyringe_5.frameNStart = frameN;  // exact frame index
      
      rightSyringe_5.setAutoDraw(true);
    }
    
    
    // if rightSyringe_5 is active this frame...
    if (rightSyringe_5.status === PsychoJS.Status.STARTED) {
    }
    
    frameRemains = 0.0 + feedbackDuration - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (rightSyringe_5.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      // keep track of stop time/frame for later
      rightSyringe_5.tStop = t;  // not accounting for scr refresh
      rightSyringe_5.frameNStop = frameN;  // exact frame index
      // update status
      rightSyringe_5.status = PsychoJS.Status.FINISHED;
      rightSyringe_5.setAutoDraw(false);
    }
    
    
    // *coinCircle_3* updates
    if (t >= 0.0 && coinCircle_3.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      coinCircle_3.tStart = t;  // (not accounting for frame time here)
      coinCircle_3.frameNStart = frameN;  // exact frame index
      
      coinCircle_3.setAutoDraw(true);
    }
    
    
    // if coinCircle_3 is active this frame...
    if (coinCircle_3.status === PsychoJS.Status.STARTED) {
    }
    
    frameRemains = feedbackDuration - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if ((coinCircle_3.status === PsychoJS.Status.STARTED || coinCircle_3.status === PsychoJS.Status.FINISHED) && t >= frameRemains) {
      // keep track of stop time/frame for later
      coinCircle_3.tStop = t;  // not accounting for scr refresh
      coinCircle_3.frameNStop = frameN;  // exact frame index
      // update status
      coinCircle_3.status = PsychoJS.Status.FINISHED;
      coinCircle_3.setAutoDraw(false);
    }
    
    
    // *rewardImage_3* updates
    if (t >= 0.0 && rewardImage_3.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      rewardImage_3.tStart = t;  // (not accounting for frame time here)
      rewardImage_3.frameNStart = frameN;  // exact frame index
      
      rewardImage_3.setAutoDraw(true);
    }
    
    
    // if rewardImage_3 is active this frame...
    if (rewardImage_3.status === PsychoJS.Status.STARTED) {
    }
    
    frameRemains = 0.0 + feedbackDuration - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (rewardImage_3.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      // keep track of stop time/frame for later
      rewardImage_3.tStop = t;  // not accounting for scr refresh
      rewardImage_3.frameNStop = frameN;  // exact frame index
      // update status
      rewardImage_3.status = PsychoJS.Status.FINISHED;
      rewardImage_3.setAutoDraw(false);
    }
    
    
    // *leftNoteText_4* updates
    if (t >= 0.0 && leftNoteText_4.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      leftNoteText_4.tStart = t;  // (not accounting for frame time here)
      leftNoteText_4.frameNStart = frameN;  // exact frame index
      
      leftNoteText_4.setAutoDraw(true);
    }
    
    
    // if leftNoteText_4 is active this frame...
    if (leftNoteText_4.status === PsychoJS.Status.STARTED) {
    }
    
    frameRemains = 0.0 + feedbackDuration - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (leftNoteText_4.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      // keep track of stop time/frame for later
      leftNoteText_4.tStop = t;  // not accounting for scr refresh
      leftNoteText_4.frameNStop = frameN;  // exact frame index
      // update status
      leftNoteText_4.status = PsychoJS.Status.FINISHED;
      leftNoteText_4.setAutoDraw(false);
    }
    
    
    // *rightNoteText_4* updates
    if (t >= 0.0 && rightNoteText_4.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      rightNoteText_4.tStart = t;  // (not accounting for frame time here)
      rightNoteText_4.frameNStart = frameN;  // exact frame index
      
      rightNoteText_4.setAutoDraw(true);
    }
    
    
    // if rightNoteText_4 is active this frame...
    if (rightNoteText_4.status === PsychoJS.Status.STARTED) {
    }
    
    frameRemains = 0.0 + feedbackDuration - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (rightNoteText_4.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      // keep track of stop time/frame for later
      rightNoteText_4.tStop = t;  // not accounting for scr refresh
      rightNoteText_4.frameNStop = frameN;  // exact frame index
      // update status
      rightNoteText_4.status = PsychoJS.Status.FINISHED;
      rightNoteText_4.setAutoDraw(false);
    }
    
    
    // *scoreBoardTextbox_5* updates
    if (t >= 0.0 && scoreBoardTextbox_5.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      scoreBoardTextbox_5.tStart = t;  // (not accounting for frame time here)
      scoreBoardTextbox_5.frameNStart = frameN;  // exact frame index
      
      scoreBoardTextbox_5.setAutoDraw(true);
    }
    
    
    // if scoreBoardTextbox_5 is active this frame...
    if (scoreBoardTextbox_5.status === PsychoJS.Status.STARTED) {
    }
    
    frameRemains = 0.0 + feedbackDuration - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (scoreBoardTextbox_5.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      // keep track of stop time/frame for later
      scoreBoardTextbox_5.tStop = t;  // not accounting for scr refresh
      scoreBoardTextbox_5.frameNStop = frameN;  // exact frame index
      // update status
      scoreBoardTextbox_5.status = PsychoJS.Status.FINISHED;
      scoreBoardTextbox_5.setAutoDraw(false);
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    trialOutputComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function trialOutputRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'trialOutput' ---
    trialOutputComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('trialOutput.stopped', globalClock.getTime());
    //stop automatically drawing feedback images
    rewardImage_3.setAutoDraw(false);
    leftLabFeedback_2.setAutoDraw(false); 
    rightLabFeedback_2.setAutoDraw(false);
    leftSyringe_2.setAutoDraw(false);
    rightSyringe_2.setAutoDraw(false);
    backgroundImage.setAutoDraw(true);
    leftNotepad.setAutoDraw(true);
    rightNotepad.setAutoDraw(true);
    scoreboardImage.setAutoDraw(true);
    
    
    // (developers note: you should addData() to psychoJS.experiment
    // like: psychoJS.experiment.addData("myColumnName", myDataEntry);
    // This here works but is not standard)
    
    //add all relevant parameters to output data
    LabTrials.addData("LeftProbability", leftProbability.toString());
    LabTrials.addData("RightProbability", rightProbability.toString());
    LabTrials.addData("LeftCured", leftCuredNum.toString());
    LabTrials.addData("RightCured", rightCuredNum.toString());
    LabTrials.addData("Level", session_n.toString());
    LabTrials.addData("Round", (round_n-1).toString());
    LabTrials.addData("Score", score_n.toString());
    LabTrials.addData("correct Choice", correctCure.toString());
    LabTrials.addData("correctly done", correctlyDone.toString());
    if(currentStimulusType === 'pathogen'){
        LabTrials.addData("Left Color", leftSyringeColor.toString());
        LabTrials.addData("Right Color", rightSyringeColor.toString());
    }else{
        LabTrials.addData("Left Color", leftPlanetColor.toString());
        LabTrials.addData("Right Color", rightPlanetColor.toString());
    }
    
    LabTrials.addData("Device", used_device.toString());
    
    // the Routine "trialOutput" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var endingScreenMaxDurationReached;
var galleryText;
var galleryPath;
var endingScreenMaxDuration;
var endingScreenComponents;
function endingScreenRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'endingScreen' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    endingScreenClock.reset(routineTimer.getTime());
    routineTimer.add(1.000000);
    endingScreenMaxDurationReached = false;
    // update component parameters for each repeat
    // Run 'Begin Routine' code from endingScript_2
    //stop all autodraws
    backgroundImage.setAutoDraw(false);
    leftNotepad.setAutoDraw(false);
    rightNotepad.setAutoDraw(false);
    scoreboardImage.setAutoDraw(false);
    leftSyringe.setAutoDraw(false);
    rightSyringe.setAutoDraw(false);
    rewardBackgroundCircle.setAutoDraw(false);
    rewardImage_3.setAutoDraw(false);
    
    galleryText = (score_endText + score_n.toString()).toString();
    if(currentStimulusType === 'pathogen'){
        galleryPath = ("resources/Gallerie/Score_" + session_n.toString() + ".png").toString();
    }
    else{
        galleryPath = ("resources/Gallerie/Planet_Score_" + (session_n - 30).toString() + ".png").toString();
    }
    
    //save level and score in shelf
    //if(canPlay == 1){
    //    psychoJS.shelf.setDictionaryFieldValue({key: ["Influenca_session_tracker", "@designer"], fieldName: expInfo['participant'], fieldValue: [session_n, score_n, languageChoice, currentDay, currentTime, timesPlayed]});
    //    }
    emptyBackground_3.setImage('resources/alternative_screen2.png');
    languageText_3.setText(endingStatement);
    psychoJS.experiment.addData('endingScreen.started', globalClock.getTime());
    endingScreenMaxDuration = null
    // keep track of which components have finished
    endingScreenComponents = [];
    endingScreenComponents.push(emptyBackground_3);
    endingScreenComponents.push(languageText_3);
    
    endingScreenComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function endingScreenRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'endingScreen' ---
    // get current time
    t = endingScreenClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *emptyBackground_3* updates
    if (t >= 0.0 && emptyBackground_3.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      emptyBackground_3.tStart = t;  // (not accounting for frame time here)
      emptyBackground_3.frameNStart = frameN;  // exact frame index
      
      emptyBackground_3.setAutoDraw(true);
    }
    
    
    // if emptyBackground_3 is active this frame...
    if (emptyBackground_3.status === PsychoJS.Status.STARTED) {
    }
    
    frameRemains = 0.0 + 1 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (emptyBackground_3.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      // keep track of stop time/frame for later
      emptyBackground_3.tStop = t;  // not accounting for scr refresh
      emptyBackground_3.frameNStop = frameN;  // exact frame index
      // update status
      emptyBackground_3.status = PsychoJS.Status.FINISHED;
      emptyBackground_3.setAutoDraw(false);
    }
    
    
    // *languageText_3* updates
    if (t >= 0.0 && languageText_3.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      languageText_3.tStart = t;  // (not accounting for frame time here)
      languageText_3.frameNStart = frameN;  // exact frame index
      
      languageText_3.setAutoDraw(true);
    }
    
    
    // if languageText_3 is active this frame...
    if (languageText_3.status === PsychoJS.Status.STARTED) {
    }
    
    frameRemains = 0.0 + 1 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (languageText_3.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      // keep track of stop time/frame for later
      languageText_3.tStop = t;  // not accounting for scr refresh
      languageText_3.frameNStop = frameN;  // exact frame index
      // update status
      languageText_3.status = PsychoJS.Status.FINISHED;
      languageText_3.setAutoDraw(false);
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    endingScreenComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine && routineTimer.getTime() > 0) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function endingScreenRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'endingScreen' ---
    endingScreenComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('endingScreen.stopped', globalClock.getTime());
    if (routineForceEnded) {
        routineTimer.reset();} else if (endingScreenMaxDurationReached) {
        endingScreenClock.add(endingScreenMaxDuration);
    } else {
        endingScreenClock.add(1.000000);
    }
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var deleteTheSceneMaxDurationReached;
var deleteTheSceneMaxDuration;
var deleteTheSceneComponents;
function deleteTheSceneRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'deleteTheScene' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    deleteTheSceneClock.reset();
    routineTimer.reset();
    deleteTheSceneMaxDurationReached = false;
    // update component parameters for each repeat
    gallery.setImage(galleryPath);
    galleryTextBox.setText(galleryText);
    endGameTextBox.setText(endGameText);
    // setup some python lists for storing info about the lastClickofGame
    lastClickofGame.clicked_name = [];
    gotValidClick = false; // until a click is received
    psychoJS.experiment.addData('deleteTheScene.started', globalClock.getTime());
    deleteTheSceneMaxDuration = null
    // keep track of which components have finished
    deleteTheSceneComponents = [];
    deleteTheSceneComponents.push(gallery);
    deleteTheSceneComponents.push(galleryTextBox);
    deleteTheSceneComponents.push(endGameButton);
    deleteTheSceneComponents.push(endGameTextBox);
    deleteTheSceneComponents.push(lastClickofGame);
    
    deleteTheSceneComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function deleteTheSceneRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'deleteTheScene' ---
    // get current time
    t = deleteTheSceneClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *gallery* updates
    if (t >= 0.0 && gallery.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      gallery.tStart = t;  // (not accounting for frame time here)
      gallery.frameNStart = frameN;  // exact frame index
      
      gallery.setAutoDraw(true);
    }
    
    
    // if gallery is active this frame...
    if (gallery.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *galleryTextBox* updates
    if (t >= 0.0 && galleryTextBox.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      galleryTextBox.tStart = t;  // (not accounting for frame time here)
      galleryTextBox.frameNStart = frameN;  // exact frame index
      
      galleryTextBox.setAutoDraw(true);
    }
    
    
    // if galleryTextBox is active this frame...
    if (galleryTextBox.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *endGameButton* updates
    if (t >= 0.0 && endGameButton.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      endGameButton.tStart = t;  // (not accounting for frame time here)
      endGameButton.frameNStart = frameN;  // exact frame index
      
      endGameButton.setAutoDraw(true);
    }
    
    
    // if endGameButton is active this frame...
    if (endGameButton.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *endGameTextBox* updates
    if (t >= 0.0 && endGameTextBox.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      endGameTextBox.tStart = t;  // (not accounting for frame time here)
      endGameTextBox.frameNStart = frameN;  // exact frame index
      
      endGameTextBox.setAutoDraw(true);
    }
    
    
    // if endGameTextBox is active this frame...
    if (endGameTextBox.status === PsychoJS.Status.STARTED) {
    }
    
    // *lastClickofGame* updates
    if (t >= 0.0 && lastClickofGame.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      lastClickofGame.tStart = t;  // (not accounting for frame time here)
      lastClickofGame.frameNStart = frameN;  // exact frame index
      
      lastClickofGame.status = PsychoJS.Status.STARTED;
      lastClickofGame.mouseClock.reset();
      prevButtonState = lastClickofGame.getPressed();  // if button is down already this ISN'T a new click
    }
    
    // if lastClickofGame is active this frame...
    if (lastClickofGame.status === PsychoJS.Status.STARTED) {
      _mouseButtons = lastClickofGame.getPressed();
      if (!_mouseButtons.every( (e,i,) => (e == prevButtonState[i]) )) { // button state changed?
        prevButtonState = _mouseButtons;
        if (_mouseButtons.reduce( (e, acc) => (e+acc) ) > 0) { // state changed to a new click
          // check if the mouse was inside our 'clickable' objects
          gotValidClick = false;
          lastClickofGame.clickableObjects = eval(endGameButton)
          ;// make sure the mouse's clickable objects are an array
          if (!Array.isArray(lastClickofGame.clickableObjects)) {
              lastClickofGame.clickableObjects = [lastClickofGame.clickableObjects];
          }
          // iterate through clickable objects and check each
          for (const obj of lastClickofGame.clickableObjects) {
              if (obj.contains(lastClickofGame)) {
                  gotValidClick = true;
                  lastClickofGame.clicked_name.push(obj.name);
              }
          }
          // check if the mouse was inside our 'clickable' objects
          gotValidClick = false;
          lastClickofGame.clickableObjects = eval(endGameButton)
          ;// make sure the mouse's clickable objects are an array
          if (!Array.isArray(lastClickofGame.clickableObjects)) {
              lastClickofGame.clickableObjects = [lastClickofGame.clickableObjects];
          }
          // iterate through clickable objects and check each
          for (const obj of lastClickofGame.clickableObjects) {
              if (obj.contains(lastClickofGame)) {
                  gotValidClick = true;
                  lastClickofGame.clicked_name.push(obj.name);
              }
          }
          if (gotValidClick === true) { // end routine on response
            continueRoutine = false;
          }
        }
      }
    }
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    deleteTheSceneComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function deleteTheSceneRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'deleteTheScene' ---
    deleteTheSceneComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('deleteTheScene.stopped', globalClock.getTime());
    // store data for psychoJS.experiment (ExperimentHandler)
    // the Routine "deleteTheScene" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var savingDataMaxDurationReached;
var savingDataMaxDuration;
var savingDataComponents;
function savingDataRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'savingData' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    savingDataClock.reset();
    routineTimer.reset();
    savingDataMaxDurationReached = false;
    // update component parameters for each repeat
    psychoJS.experiment.addData('savingData.started', globalClock.getTime());
    savingDataMaxDuration = null
    // keep track of which components have finished
    savingDataComponents = [];
    
    savingDataComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function savingDataRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'savingData' ---
    // get current time
    t = savingDataClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    savingDataComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function savingDataRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'savingData' ---
    savingDataComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('savingData.stopped', globalClock.getTime());
    if(doShelfExtract){ // if we don't run locally
        //save level and score in shelf
        if(canPlay == 1){
            psychoJS.shelf.setDictionaryFieldValue({key: ["session_tracker"],
            fieldName: expInfo['participant'],
            fieldValue: [session_n, score_n, languageChoice, currentDay, currentTime, timesPlayed]});
            }
    
        if(canPlay == 0){
            psychoJS.shelf.setDictionaryFieldValue({key: ["session_tracker"],
            fieldName: expInfo['participant'],
            fieldValue: [session_n-1, score_n, languageChoice, lastDayPlayed, lastTimePlayed, timesPlayed-1]});
            }
    }
    // the Routine "savingData" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


function importConditions(currentLoop) {
  return async function () {
    psychoJS.importAttributes(currentLoop.getCurrentTrial());
    return Scheduler.Event.NEXT;
    };
}


async function quitPsychoJS(message, isCompleted) {
  // Check for and save orphaned data
  if (psychoJS.experiment.isEntryEmpty()) {
    psychoJS.experiment.nextEntry();
  }
  psychoJS.window.close();
  psychoJS.quit({message: message, isCompleted: isCompleted});
  
  return Scheduler.Event.QUIT;
}
