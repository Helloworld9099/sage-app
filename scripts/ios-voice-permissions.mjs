import {readFileSync,writeFileSync} from 'node:fs';
const file='ios/App/App/Info.plist';
let text=readFileSync(file,'utf8');
const fields={
  NSMicrophoneUsageDescription:'Sage uses the microphone only when you enable voice assistance to find a practice lesson.',
  NSSpeechRecognitionUsageDescription:'Sage recognizes your spoken question to suggest a practice lesson.'
};
for(const [key,value] of Object.entries(fields)){
  if(new RegExp('<key>\\s*'+key+'\\s*</key>').test(text))continue;
  const at=text.lastIndexOf('</dict>');
  if(at<0)throw new Error('Unexpected iOS Info.plist format');
  text=text.slice(0,at)+'\t<key>'+key+'</key>\n\t<string>'+value+'</string>\n'+text.slice(at);
}
writeFileSync(file,text);
