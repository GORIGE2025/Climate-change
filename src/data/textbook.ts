import { TextbookTopic } from '../types';

export const TEXTBOOK_LESSON_INFO = {
  class: 'తరగతి 5 (Class 5)',
  subject: 'మన అద్భుత ప్రపంచం (EVS)',
  lessonNumber: 'పాఠం 2',
  titleTe: 'వాతావరణ మార్పు (Climate Change)',
  outcomesTe: [
    'వాతావరణాన్ని నిర్వచించడం',
    'వాతావరణ మార్పుల కారణాలు గుర్తించడం (మానవ & సహజ)',
    'అటవీ నిర్మూలన ప్రభావాలు అర్థం చేసుకోవడం',
    'ప్లాస్టిక్ రహిత పర్యావరణ అనుకూల అలవాట్లు పెంచుకోవడం',
    'కోడింగ్ అల్గారిథమ్స్ ద్వారా పర్యావరణ సమస్యల పరిష్కారం'
  ]
};

export const TEXTBOOK_TOPICS: TextbookTopic[] = [
  {
    id: 'definition',
    titleTe: '1. వాతావరణం అంటే ఏమిటి?',
    titleEn: '1. What is Climate?',
    icon: '🌤️',
    contentTe: [
      'ఒక ప్రాంతంలో దీర్ఘకాలం పాటు (చాలా సంవత్సరాలు) ఉండే ఉష్ణోగ్రత, వర్షపాతం, గాలి దిశ మొదలైన పరిస్థితులను వాతావరణం (Climate) అంటారు.',
      'చాలా సంవత్సరాల పాటు ఈ పరిస్థితులలో అసాధారణ మార్పులు సంభవించినప్పుడు దానిని "వాతావరణ మార్పు" (Climate Change) అంటారు.'
    ],
    contentEn: [
      'Climate refers to the average weather patterns (temperature, rainfall, wind) of a region over a long period of time.',
      'Unusual changes in these patterns over many years lead to Climate Change.'
    ],
    keyTermsTe: ['ఉష్ణోగ్రత (Temperature)', 'వర్షపాతం (Rainfall)', 'దీర్ఘకాలిక మార్పు (Long-term Change)']
  },
  {
    id: 'causes',
    titleTe: '2. వాతావరణ మార్పుకు కారణాలు',
    titleEn: '2. Causes of Climate Change',
    icon: '🏭',
    contentTe: [
      '1. మానవ కార్యకలాపాలు (Human Activities): విచక్షణారహితంగా చెట్లను నరకడం (Deforestation), పెట్రోల్/బొగ్గు/ఇంధనాలను విపరీతంగా మండించడం, రసాయనాలు మరియు ఫ్యాక్టరీ పొగ.',
      '2. సహజ కారణాలు (Natural Causes): అగ్నిపర్వతాలు పేలడం (Volcanoes), ప్రకృతి వైపరీత్యాలు.'
    ],
    contentEn: [
      '1. Human Activities: Deforestation (cutting trees), burning fossil fuels (coal, petrol), industrial smoke & chemical pollution.',
      '2. Natural Causes: Volcanic eruptions and natural earth shifts.'
    ],
    keyTermsTe: ['చెట్లు నరకడం (Deforestation)', 'ఇంధనాలు మండించడం (Fossil Fuels)', 'కాలుష్యం (Pollution)']
  },
  {
    id: 'effects',
    titleTe: '3. వాతావరణ మార్పుల ప్రభావాలు',
    titleEn: '3. Effects of Climate Change',
    icon: '🌊',
    contentTe: [
      'కొన్ని ప్రాంతాల్లో భారీ వర్షాలు, తుఫానులు మరియు వరదలు వస్తాయి.',
      'మరికొన్ని ప్రాంతాల్లో వర్షాలు పడక తీవ్రమైన కరువు (Droughts) ఏర్పడుతుంది.',
      'శీతల ప్రాంతాల్లో మంచు కరిగి ధ్రువ ఎలుగుబంట్లు వంటి జంతువులు ఇబ్బంది పడతాయి.',
      'అడవుల్లో తీవ్రమైన వేడికి కార్చిచ్చు (Forest Fires) వ్యాపిస్తుంది.'
    ],
    contentEn: [
      'Heavy unseasonal rains, cyclones, and sudden flash floods in coastal areas.',
      'Severe droughts and dried riverbeds in rain-deficit zones.',
      'Melting glaciers causing sea-level rise and habitat loss.',
      'Extreme summer temperatures causing wildfire hazards.'
    ],
    keyTermsTe: ['తుఫానులు (Cyclones)', 'వరదలు (Floods)', 'కరువు (Drought)', 'కార్చిచ్చు (Forest Fire)']
  },
  {
    id: 'solutions',
    titleTe: '4. మనం చేయగలిగిన పరిష్కారాలు',
    titleEn: '4. Solutions We Can Do',
    icon: '🌿',
    contentTe: [
      'ఎక్కువగా మొక్కలు నాటడం మరియు చెట్లను రక్షించడం.',
      'ఒంటరిగా వాహనాలలో వెళ్ళకుండా సైకిల్ తొక్కడం లేదా నడవడం.',
      'ఒక్కసారి వాడి పారేసే ప్లాస్టిక్ సంచులు & పెన్నులు కాకుండా గుడ్డ సంచులు, రీసైకిల్ ఉత్పత్తులు వాడడం.',
      'సౌర శక్తి (Solar Energy) వంటి పునరుత్పాదక ఇంధనాలను ఉపయోగించడం.'
    ],
    contentEn: [
      'Plant more trees and preserve existing forests.',
      'Use bicycles or walk for short distances instead of motor vehicles.',
      'Avoid single-use plastics; switch to cloth bags and eco-friendly stationary.',
      'Embrace renewable solar and wind energy.'
    ],
    keyTermsTe: ['మొక్కలు నాటడం (Afforestation)', 'సౌర శక్తి (Solar Energy)', 'గుడ్డ సంచులు (Cloth Bags)']
  }
];
