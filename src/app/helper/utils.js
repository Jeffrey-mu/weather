/**
 * 您可以将常用的方法、或系统 API，统一封装，暴露全局，以便各页面、组件调用，而无需 require / import.
 */
const prompt = require('@system.prompt')

/**
 * 拼接 url 和参数
 */
function queryString(url, query) {
  let str = []
  for (let key in query) {
    str.push(key + '=' + query[key])
  }
  let paramStr = str.join('&')
  return paramStr ? `${url}?${paramStr}` : url
}

function showToast(message = '', duration = 0) {
  if (!message) return
  prompt.showToast({
    message: message,
    duration
  })
}

/*
 * 分享图片至系统分享面板
 * @param {String} url 远程图片链接或本地路径
 */
function shareImage(url, cb = () => {}) {
  if (!url) return
  const share = require('@system.share')
  const request = require('@system.request')
  const prompt = require('@system.prompt')

  // 如果是以 http 开头，先下载到缓存再分享；否则认为已是本地 uri
  const isRemote = /^https?:/.test(url)
  const doShare = (localUri) => {
    share.share({
      type: 'image',
      uri: localUri,
      success: () => {
        prompt.showToast({ message: '已调起分享' })
        cb(true)
      },
      fail: () => {
        prompt.showToast({ message: '分享失败' })
        cb(false)
      }
    })
  }

  if (!isRemote) {
    doShare(url)
    return
  }

  const tempPath = `internal://cache/share_${Date.now()}.jpg`
  request.download({
    url,
    fileUri: tempPath,
    success: (d) => {
      request.onDownloadComplete(({ token, success }) => {
        if (success) doShare(tempPath)
        else prompt.showToast({ message: '下载失败, 无法分享' })
      })
    },
    fail: () => {
      prompt.showToast({ message: '下载失败, 无法分享' })
    }
  })
}

export default {
  showToast,
  queryString,
  shareImage
}
