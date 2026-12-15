export function decodeHtmlEntities(value) {
  const document = new DOMParser().parseFromString(value, 'text/html')
  return document.body.textContent ?? ''
}

export function displayAnswerFormat(correctAnswer,incorrect1,incorrect2,incorrect3){
  let current_list=[]
  current_list.push(decodeHtmlEntities(correctAnswer))
  current_list.push(decodeHtmlEntities(incorrect1))
  current_list.push(decodeHtmlEntities(incorrect2))
  current_list.push(decodeHtmlEntities(incorrect3))
  let list=[]
  while(current_list.length!=0){
   let randomNumber=Math.floor(Math.random() * current_list.length);
    list.push(current_list[randomNumber])
    let lastElement=current_list[current_list.length-1];
     current_list[randomNumber]=lastElement;
     current_list.pop()
  }
  return list

}