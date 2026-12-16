let session = null

export async function fetchQuestionCounts() {
  const response = await fetch('https://opentdb.com/api_count.php?category=18')
  const data = await response.json()
  const counts = data.category_question_count

  if (
    !response.ok ||
    !counts ||
    !Number.isInteger(counts.total_easy_question_count) ||
    !Number.isInteger(counts.total_medium_question_count) ||
    !Number.isInteger(counts.total_hard_question_count)
  ) {
    throw new Error('Unable to load question availability')
  }

  return {
    easy: counts.total_easy_question_count,
    medium: counts.total_medium_question_count,
    hard: counts.total_hard_question_count,
  }
}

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
  if (session === null) {
    await createSession()
  }

  const waitForRateLimit = () =>
    new Promise((resolve) => setTimeout(resolve, 5100))
  const requestQuestions = (amount) =>
    fetch(
      `https://opentdb.com/api.php?amount=${amount}&category=18&difficulty=${difficultyValue}&type=multiple&token=${session}`,
    )

  let amount = Number(questionCount)
  let response
  let jsonResponse
  let resetAttempted = false
  let rateLimitRetries = 0

  while (true) {
    response = await requestQuestions(amount)
    jsonResponse = await response.json()

    if (jsonResponse.response_code === 4 && !resetAttempted) {
      resetAttempted = true
      await resetSession(session)
      await waitForRateLimit()
      continue
    }

    if (jsonResponse.response_code === 1 && amount > 1) {
      amount = Math.max(1, Math.floor(amount / 2))
      await waitForRateLimit()
      continue
    }

    if (jsonResponse.response_code === 5 && rateLimitRetries < 2) {
      rateLimitRetries += 1
      await waitForRateLimit()
      continue
    }

    break
  }

  if (!response.ok || jsonResponse.response_code !== 0) {
    throw new Error(
      jsonResponse.response_code === 1
        ? 'No questions are available for this category and difficulty.'
        : jsonResponse.response_code === 5
          ? 'The quiz API is rate-limiting requests. Please wait a moment and try again.'
          : jsonResponse.response_message || 'Unable to fetch quiz questions',
    )
  }

  return jsonResponse
}
