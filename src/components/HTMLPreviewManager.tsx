import { useState, useMemo, useEffect } from 'react'

interface HtmlFile {
  name: string
  ctime: string
}

export default function HTMLPreviewManager() {
  const [selectedFile, setSelectedFile] = useState<string | null>(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [allFiles, setAllFiles] = useState<HtmlFile[]>([])
  const [isCollapsed, setIsCollapsed] = useState(false)

  useEffect(() => {
    fetch('/fileList.json')
      .then(res => res.json())
      .then(data => setAllFiles(data))
      .catch(err => console.error('Failed to fetch file list:', err))
  }, [])

  const filteredFiles = useMemo(() => {
    return allFiles.filter(file => 
      file.name.toLowerCase().includes(searchTerm.toLowerCase())
    )
  }, [searchTerm, allFiles])

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    const month = date.getMonth() + 1
    const day = date.getDate()
    return `${month}/${day}`
  }

  const getFileType = (fileName: string) => {
    return fileName.endsWith('.tsx') ? 'tsx' : 'html'
  }

  const copyLink = () => {
    if (selectedFile) {
      const url = `${window.location.origin}/html-files/${selectedFile}`
      navigator.clipboard.writeText(url).then(() => {
        alert('链接已复制到剪贴板')
      })
    }
  }

  return (
    <div className="relative h-screen">
      {/* 左侧文件列表 */}
      {!isCollapsed && (
        <div className="absolute left-0 top-0 h-full w-80 bg-white border-r border-gray-200 z-10 flex flex-col">
          {/* 头部 */}
          <div className="px-4 py-3 border-b border-gray-200 flex items-center justify-between">
            <h1 className="text-base font-semibold text-gray-900">文件预览</h1>
            <button
              onClick={() => setIsCollapsed(true)}
              className="p-1.5 hover:bg-gray-100 rounded transition-colors"
              title="收起侧边栏"
            >
              <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 19l-7-7 7-7m8 14l-7-7 7-7"/>
              </svg>
            </button>
          </div>

          {/* 搜索框 */}
          <div className="px-4 py-2 border-b border-gray-200">
            <input
              type="text"
              placeholder="搜索文件..."
              className="w-full px-3 py-1.5 text-sm border border-gray-300 rounded focus:outline-none focus:border-blue-500"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          {/* 文件计数 */}
          <div className="px-4 py-2 text-xs text-gray-500 border-b border-gray-200">
            共 {filteredFiles.length} 个文件
          </div>

          {/* 文件列表 */}
          <div className="flex-1 overflow-y-auto">
            {filteredFiles.map(file => {
              const isSelected = selectedFile === file.name
              const fileType = getFileType(file.name)
              return (
                <button
                  key={file.name}
                  onClick={() => setSelectedFile(file.name)}
                  className={`w-full text-left px-4 py-2 border-b border-gray-100 transition-colors ${
                    isSelected 
                      ? 'bg-blue-50' 
                      : 'hover:bg-gray-50'
                  }`}
                >
                  <div className="text-sm text-gray-800 truncate mb-0.5">
                    {file.name.replace(/\.(html|tsx)$/, '')}
                  </div>
                  <div className="flex items-center gap-2 text-xs text-gray-500">
                    <span>{formatDate(file.ctime)}</span>
                    <span>{fileType}</span>
                  </div>
                </button>
              )
            })}
          </div>
        </div>
      )}

      {/* 折叠按钮 - 左下角固定 */}
      {isCollapsed && (
        <button
          onClick={() => setIsCollapsed(false)}
          className="absolute left-2 bottom-2 p-2 bg-white hover:bg-gray-50 border border-gray-200 rounded shadow-sm transition-colors z-20"
          title="展开文件列表"
        >
          <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h7"/>
          </svg>
        </button>
      )}

      {/* 右侧预览区域 - 全屏预览 */}
      <div 
        className="h-full bg-white" 
        style={{ marginLeft: isCollapsed ? 0 : '320px' }}
      >
        {selectedFile ? (
          <>
            {/* 浮动工具栏 - 右下角 */}
            <div className="fixed bottom-4 right-4 flex items-center gap-2 z-30">
              <button
                onClick={copyLink}
                className="px-3 py-2 text-sm bg-white hover:bg-gray-50 text-gray-700 border border-gray-300 rounded shadow-sm transition-colors"
                title="复制链接"
              >
                复制链接
              </button>
              <a
                href={`/html-files/${selectedFile}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-2 text-sm bg-blue-600 hover:bg-blue-700 text-white rounded shadow-sm transition-colors"
              >
                在新窗口打开
              </a>
            </div>
            
            {/* 预览区域 */}
            <iframe
              src={`/html-files/${selectedFile}`}
              className="w-full h-full border-0"
              title="HTML Preview"
            />
          </>
        ) : (
          /* 空状态 */
          <div className="h-full flex items-center justify-center">
            <div className="text-center text-gray-500">
              <p className="text-base mb-1">选择文件预览</p>
              <p className="text-sm">从左侧文件列表中选择一个文件开始预览</p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
