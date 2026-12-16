let session = null

async function createSession() {
  const response = await fetch(
    'https://opentdb.com/api_token.php?command=request',
  )
  const data = await response.json()
 
  if (!response.ok || data.response_code !== 0 || !data.token) {
    throw new Error(data.response_message || 'Unable to create a session')
  }

  session = data.token
  return data
}

async function resetSession(currentSession) {
  const resetResponse = await fetch(
    `https://opentdb.com/api_token.php?command=reset&token=${currentSession}`,
  )
  const resetData = await resetResponse.json()
 
  if (!resetResponse.ok || resetData.response_code !== 0 || !resetData.token) {
    throw new Error(resetData.response_message || 'Unable to reset the session')
  }

  session = resetData.token
}

export async function fetchAPI(questionCount, difficultyValue) {
  
  if(session===null){
      await createSession()
  }
  

  let response = await fetch(
    `https://opentdb.com/api.php?amount=${questionCount}&category=18&difficulty=${difficultyValue}&type=multiple&token=${session}`,
  )
  let jsonResponse = await response.json()

  if (jsonResponse.response_code ===4) {
        await resetSession(session)   
      response = await fetch(
      `https://opentdb.com/api.php?amount=${questionCount}&category=18&difficulty=${difficultyValue}&type=multiple&token=${session}`,
    )
    }
  
    jsonResponse = await response.json()
  

  if (!response.ok || jsonResponse.response_code !== 0) {
    throw new Error(
      jsonResponse.response_message || 'Unable to fetch quiz questions',
    )
  }

  return jsonResponse
}
