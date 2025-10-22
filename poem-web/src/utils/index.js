export function loadScript(url) {
  // 检查脚本是否已经加载
  if (document.head.querySelector(`script[src="${url}"]`)) {
    console.log(`脚本(${url})已加载`)
    return
  }
  return new Promise((resolve, reject) => {
    const script = document.createElement('script')
    script.type = 'text/javascript'
    script.onload = () => {
      console.log(`脚本(${url})加载完成`)
      resolve()
    }
    script.onerror = reject
    script.src = url
    document.head.appendChild(script)
  })
}

export function loadStyle(url) {
  // 检查样式是否已经加载
  if (document.head.querySelector(`link[href="${url}"]`)) {
    console.log(`样式(${url})已加载`)
    return
  }
  return new Promise((resolve, reject) => {
    const link = document.createElement('link')
    link.rel = 'stylesheet'
    link.href = url
    link.onload = () => {
      console.log(`样式(${url})加载完成`)
      resolve()
    }
    link.onerror = reject
    document.head.appendChild(link)
  })
}