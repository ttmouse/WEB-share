import { useState, useMemo, useEffect } from 'react'

interface HtmlFile {
  name: string
  ctime: string
  tags: string[]
}

export default function HTMLPreviewManager() {
  const [selectedFile, setSelectedFile] = useState<string | null>(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [allFiles, setAllFiles] = useState<HtmlFile[]>([])
  const [isCollapsed, setIsCollapsed] = useState(false)
  const [customNames, setCustomNames] = useState<Record<string, string>>({})
  const [editingFile, setEditingFile] = useState<string | null>(null)
  const [editValue, setEditValue] = useState('')
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [selectedTag, setSelectedTag] = useState<string | null>(null)
  const [showMore, setShowMore] = useState(false)

  useEffect(() => {
    const stored = localStorage.getItem('fileCustomNames')
    if (stored) {
      setCustomNames(JSON.parse(stored))
    }
  }, [])

  const saveCustomName = (fileName: string, name: string) => {
    const newNames = { ...customNames, [fileName]: name }
    setCustomNames(newNames)
    localStorage.setItem('fileCustomNames', JSON.stringify(newNames))
    setEditingFile(null)
    setEditValue('')
  }

  const startEdit = (fileName: string, e: React.MouseEvent) => {
    e.stopPropagation()
    setEditingFile(fileName)
    setEditValue(customNames[fileName] || fileName.replace(/\.(html|tsx)$/, ''))
  }

  const handleEditKeyDown = (fileName: string, e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      saveCustomName(fileName, editValue)
    } else if (e.key === 'Escape') {
      setEditingFile(null)
      setEditValue('')
    }
  }

  useEffect(() => {
    let active = true

    const fetchFiles = () => {
      fetch('./fileList.json')
        .then(res => {
          if (!res.ok) throw new Error(`HTTP ${res.status}`)
          return res.json()
        })
        .then(data => {
          if (active) {
            setAllFiles(data)
            setIsLoading(false)
            setError(null)
          }
        })
        .catch(err => {
          if (active) {
            setError(err.message)
            setIsLoading(false)
          }
        })
    }

    fetchFiles()

    // Dev 模式下轮询，拷贝新文件后自动刷新列表
    let interval: ReturnType<typeof setInterval> | undefined
    if (import.meta.env.DEV) {
      interval = setInterval(fetchFiles, 3000)
    }

    return () => {
      active = false
      if (interval) clearInterval(interval)
    }
  }, [])

  const allTags = useMemo(() => {
    const tagCount = new Map<string, number>()
    allFiles.forEach(file => {
      if (file.tags) {
        file.tags.forEach(tag => {
          tagCount.set(tag, (tagCount.get(tag) || 0) + 1)
        })
      }
    })
    return Array.from(tagCount.entries())
      .sort((a, b) => b[1] - a[1])
      .map(([tag]) => tag)
  }, [allFiles])

  const visibleTags = useMemo(() => allTags.slice(0, 4), [allTags])
  const moreTags = useMemo(() => allTags.slice(4), [allTags])

  const filteredFiles = useMemo(() => {
    const term = searchTerm.toLowerCase()
    return allFiles.filter(file => {
      const matchesSearch = 
        file.name.toLowerCase().includes(term) ||
        (customNames[file.name]?.toLowerCase().includes(term))
      const matchesTag = !selectedTag || (file.tags && file.tags.includes(selectedTag))
      return matchesSearch && matchesTag
    })
  }, [searchTerm, allFiles, customNames, selectedTag])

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
      const url = `${window.location.origin}/WEB-share/html-files/${selectedFile}`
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
            <h1 className="text-base font-medium text-gray-800">HTML 文件</h1>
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

          {/* 标签筛选 - Tab 模式 */}
          <div className="px-4 py-2 border-b border-gray-200">
            <div className="flex items-center gap-1">
              <button
                onClick={() => setSelectedTag(null)}
                className={`flex-shrink-0 px-2 py-0.5 text-xs rounded-full transition-colors ${
                  !selectedTag
                    ? 'bg-blue-500 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                全部
              </button>
              {visibleTags.map(tag => (
                <button
                  key={tag}
                  onClick={() => setSelectedTag(prev => prev === tag ? null : tag)}
                  className={`flex-shrink-0 px-2 py-0.5 text-xs rounded-full transition-colors ${
                    selectedTag === tag
                      ? 'bg-blue-500 text-white'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {tag}
                </button>
              ))}
              {moreTags.length > 0 && (
                <div className="relative flex-shrink-0 ml-auto">
                  <button
                    onClick={() => setShowMore(!showMore)}
                    className="px-2 py-0.5 text-xs rounded-full bg-gray-100 text-gray-600 hover:bg-gray-200 transition-colors flex items-center gap-0.5"
                  >
                    更多
                    <svg className={`w-3 h-3 transition-transform ${showMore ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7"/>
                    </svg>
                  </button>
                  {showMore && (
                    <>
                      <div className="fixed inset-0 z-40" onClick={() => setShowMore(false)} />
                      <div className="absolute right-0 top-full mt-1 bg-white border border-gray-200 rounded shadow-lg p-2 z-50 min-w-[120px]">
                        <div className="flex flex-wrap gap-1">
                          {moreTags.map(tag => (
                            <button
                              key={tag}
                              onClick={() => { setSelectedTag(prev => prev === tag ? null : tag); setShowMore(false) }}
                              className={`px-2 py-0.5 text-xs rounded-full transition-colors ${
                                selectedTag === tag
                                  ? 'bg-blue-500 text-white'
                                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                              }`}
                            >
                              {tag}
                            </button>
                          ))}
                        </div>
                      </div>
                    </>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* 文件计数 */}
          <div className="px-4 py-2 text-xs text-gray-500 border-b border-gray-200">
            {selectedTag
              ? `筛选: ${filteredFiles.length} / ${allFiles.length} 个文件`
              : `共 ${filteredFiles.length} 个文件`
            }
          </div>

          {/* 文件列表 */}
          <div className="flex-1 overflow-y-auto">
            {isLoading ? (
              <div className="px-4 py-8 text-center text-sm text-gray-400">
                加载中...
              </div>
            ) : error ? (
              <div className="px-4 py-8 text-center">
                <p className="text-sm text-red-500 mb-2">加载失败: {error}</p>
                <button
                  onClick={() => window.location.reload()}
                  className="text-xs text-blue-500 hover:underline"
                >
                  重试
                </button>
              </div>
            ) : filteredFiles.length === 0 ? (
              <div className="px-4 py-8 text-center text-sm text-gray-400">
                {searchTerm ? '没有匹配的文件' : '目录为空'}
              </div>
            ) : (
              filteredFiles.map(file => {
              const isSelected = selectedFile === file.name
              const fileType = getFileType(file.name)
              const displayName = customNames[file.name] || file.name.replace(/\.(html|tsx)$/, '')
              const isEditing = editingFile === file.name

              return (
                <div
                  key={file.name}
                  onClick={() => !isEditing && setSelectedFile(file.name)}
                  className={`w-full text-left px-4 py-2 border-b border-gray-100 transition-colors group ${
                    isSelected 
                      ? 'bg-blue-50' 
                      : 'hover:bg-gray-50'
                  }`}
                >
                  {isEditing ? (
                    <input
                      type="text"
                      autoFocus
                      className="w-full px-2 py-1 text-sm border border-blue-500 rounded focus:outline-none"
                      value={editValue}
                      onChange={(e) => setEditValue(e.target.value)}
                      onKeyDown={(e) => handleEditKeyDown(file.name, e)}
                      onBlur={() => saveCustomName(file.name, editValue)}
                      onClick={(e) => e.stopPropagation()}
                    />
                  ) : (
                    <>
                      <div className="flex items-center justify-between mb-0.5">
                        <span className="text-sm text-gray-700 truncate flex-1">
                          {displayName}
                        </span>
                        <button
                          onClick={(e) => startEdit(file.name, e)}
                          className="opacity-0 group-hover:opacity-100 p-1 hover:bg-gray-200 rounded transition-opacity ml-2"
                          title="编辑名称"
                        >
                          <svg className="w-3.5 h-3.5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"/>
                          </svg>
                        </button>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-gray-500 flex-wrap">
                        <span>{formatDate(file.ctime)}</span>
                        <span>{fileType}</span>
                        {file.tags && file.tags.length > 0 && (
                          <div className="flex gap-1">
                            {file.tags.slice(0, 2).map(tag => (
                              <span key={tag} className="px-1 py-0.5 bg-gray-100 text-gray-500 rounded text-xs">
                                {tag}
                              </span>
                            ))}
                            {file.tags.length > 2 && (
                              <span className="text-gray-400">+{file.tags.length - 2}</span>
                            )}
                          </div>
                        )}
                      </div>
                    </>
                  )}
                </div>
              )
            })
            )}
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
            {/* 浮动工具栏 - 右上角 */}
            <div className="fixed top-4 right-4 flex items-center gap-2 z-30">
              <button
                onClick={copyLink}
                className="px-3 py-2 text-sm bg-white hover:bg-gray-50 text-gray-600 border border-gray-300 rounded shadow-sm transition-colors"
                title="复制链接"
              >
                复制链接
              </button>
              <a
                href={`./html-files/${selectedFile}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-2 text-sm bg-blue-600 hover:bg-blue-700 text-white rounded shadow-sm transition-colors"
              >
                在新窗口打开
              </a>
            </div>
            
            {/* 预览区域 */}
            <iframe
              key={selectedFile}
              src={`./html-files/${selectedFile}`}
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
