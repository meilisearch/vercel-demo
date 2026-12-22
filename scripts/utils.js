const watchTask = async (client, uid, taskUid) => {
  console.log(`${uid} index: adding documents`)
  const task = await client.waitForTask(taskUid, { timeOutMs: 60000 })
  if (task.status !== 'succeeded') {
    throw new Error(`Adding documents to "${uid}" failed`)
  }
  console.log(`All documents added to "${uid}"`)
}

const checkData = async (client, indexName) => {
  try {
    const indexesObject = await client.getIndexes()
    const indexes = indexesObject.results
    if (indexes && indexes.some(index => index.uid === indexName)) {
      const firstIndexStats = await client.index(indexName).getStats()
      return firstIndexStats?.numberOfDocuments
    } else {
      return 0
    }
  } catch (e) {
    return e
  }
}

const utils = {
  watchTask,
  checkData,
}

module.exports = utils
