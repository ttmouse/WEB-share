import { useState, useMemo } from 'react'

// 从 public/html-files 目录获取所有文件
// 手动指定创建时间以确保稳定的倒序排序
const allFiles = [
  { name: 'deep_tax业务信息图谱_纯html版.html', ctime: new Date('2026-04-07T18:00:00') },
  { name: '应急治理ai化全景图.html', ctime: new Date('2026-04-07T17:00:00') },
  { name: 'linkedin_recruiting_insights_dashboard.html', ctime: new Date('2026-04-07T16:00:00') },
  { name: 'AI 交互原则.html', ctime: new Date('2026-04-07T15:00:00') },
  { name: 'Acme 财税大模型.html', ctime: new Date('2026-04-07T14:00:00') },
  { name: '硅谷 AI 启示录网页.html', ctime: new Date('2026-04-06T12:00:00') },
  { name: '应急管理产品架构交互示意图.html', ctime: new Date('2026-04-06T11:00:00') },
  { name: '应急管理业务层级关系与运营角色页面.html', ctime: new Date('2026-04-06T10:00:00') },
  { name: 'rongyisuan_init_demo.html', ctime: new Date('2026-04-06T09:00:00') },
  { name: 'rongyisuan_ai_home_demo (2).html', ctime: new Date('2026-04-06T08:00:00') },
  { name: 'liangzhu_monthly_report_demo.html', ctime: new Date('2026-04-06T07:00:00') },
  { name: 'g端与b端边界治理与商业化路径（交互版） (2).html', ctime: new Date('2026-04-06T06:00:00') },
  { name: 'expert_management_dashboard.html', ctime: new Date('2026-04-06T05:00:00') },
  { name: 'enterprise_vs_personal_knowledge_conclusion_v4.html', ctime: new Date('2026-04-06T04:00:00') },
  { name: 'enterprise_context_demo.html', ctime: new Date('2026-04-06T03:00:00') },
  { name: 'dashboard_style_demo.html', ctime: new Date('2026-04-06T02:00:00') },
].sort((a, b) => b.ctime.getTime() - a.ctime.getTime());

export default function HTMLPreviewManager() {
  const [selectedFile, setSelectedFile] = useState<string | null>(null)
  const [searchTerm, setSearchTerm] = useState('')

  const filteredFiles = useMemo(() => {
    return allFiles.filter(file => 
      file.name.toLowerCase().includes(searchTerm.toLowerCase())
    )
  }, [searchTerm])

  return (
    <div className="flex h-screen bg-gray-100">
      {/* 左侧文件列表 */}
      <div className="w-80 bg-white shadow-lg overflow-hidden flex flex-col">
        <div className="p-4 bg-blue-600 text-white">
          <h1 className="text-lg font-semibold">HTML 文件列表</h1>
          <p className="text-sm text-blue-100 mt-1">共 {filteredFiles.length} 个文件</p>
        </div>
        
        {/* 搜索框 */}
        <div className="p-2 border-b">
          <input
            type="text"
            placeholder="搜索文件..."
            className="w-full px-3 py-2 border rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        
        <div className="flex-1 overflow-y-auto">
          {filteredFiles.map((file) => (
            <button
              key={file.name}
              onClick={() => setSelectedFile(file.name)}
              className={`w-full text-left px-4 py-3 border-b border-gray-200 transition-colors ${
                selectedFile === file.name
                  ? 'bg-blue-50 text-blue-700 border-l-4 border-l-blue-600'
                  : 'hover:bg-gray-50 text-gray-700'
              }`}
            >
              <div className="flex items-center">
                <svg
                  className={`w-5 h-5 mr-3 ${
                    selectedFile === file.name ? 'text-blue-600' : 'text-gray-400'
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
                <span className="truncate text-sm font-medium">{file.name}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* 右侧预览区域 */}
      <div className="flex-1 flex flex-col">
        {selectedFile ? (
          <>
            <div className="bg-white border-b px-6 py-3 flex items-center justify-between">
              <div className="flex items-center">
                <svg className="w-5 h-5 text-gray-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
                <span className="text-sm text-gray-600 font-medium">{selectedFile}</span>
              </div>
              <a
                href={`/html-files/${selectedFile}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-blue-600 hover:text-blue-700 font-medium flex items-center"
              >
                在新窗口打开
                <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
            </div>
            <iframe
              src={`/html-files/${selectedFile}`}
              className="flex-1 w-full bg-white"
              title="HTML Preview"
            />
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center bg-gray-50">
            <div className="text-center">
              <svg className="w-16 h-16 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <p className="text-gray-500 text-lg">请从左侧选择一个文件预览</p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
