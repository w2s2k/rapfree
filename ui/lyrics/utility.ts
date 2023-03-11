import randomPick from '@/utility/random.generation';
import words from './words.json';
const getRandomWordBySubject = (subject:any) =>{
    const filteredWords = words.filter(word => word.subject === subject);
    /* console.log({filteredWords,subject}) */
    const randomWord = randomPick(filteredWords);
    /* console.log({randomWord}) */
    return randomWord
}
  
  const getRandomSubject = ()=> {
    const randomWord:any = randomPick(words)
    /* console.log("getRandomSubject",{randomWord,words}) */
    const randomSubject = randomWord.subject;
    /* console.log({randomSubject}) */
    return randomSubject
  }
  
export {
  getRandomWordBySubject,
    getRandomSubject
}
  