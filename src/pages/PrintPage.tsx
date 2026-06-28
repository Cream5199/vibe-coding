import { useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { usePackage } from '../hooks/usePackages'
import { formatCurrency } from '../data/mockData'
import {
  buildReimbursementNoteText,
  calcTotalAmount,
  deriveAlerts,
  deriveCategorySummary,
  itemStatusLabel,
} from '../utils/expenseUtils'
import { Button } from '../components/ui/Button'

/** 打印版报销资料包（浏览器「另存为 PDF」） */
export function PrintPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { pkg } = usePackage(id)

  useEffect(() => {
    if (id && !pkg) {
      navigate('/', { replace: true })
    }
  }, [id, pkg, navigate])

  if (!pkg) {
    return null
  }

  const expenses = pkg.expenses
  const categories = deriveCategorySummary(expenses)
  const alerts = deriveAlerts(expenses)
  const totalAmount = calcTotalAmount(expenses)
  const noteText = buildReimbursementNoteText(pkg.name, expenses)

  const handlePrint = () => {
    try {
      window.print()
    } catch (err) {
      console.error('print failed', err)
    }
  }

  return (
    <div className="print-page">
      {/* 屏幕工具栏：打印时隐藏 */}
      <div className="print-toolbar no-print">
        <Button variant="secondary" onClick={() => navigate(-1)}>
          返回
        </Button>
        <Button onClick={handlePrint}>打印 / 保存为 PDF</Button>
      </div>

      <article className="print-document">
        <h1 className="print-title">报销资料包</h1>

        <dl className="print-meta">
          <div>
            <dt>资料包名称</dt>
            <dd>{pkg.name}</dd>
          </div>
          <div>
            <dt>报销类型</dt>
            <dd>{pkg.type}</dd>
          </div>
          <div>
            <dt>时间范围</dt>
            <dd>{pkg.dateRange}</dd>
          </div>
          <div>
            <dt>报销人</dt>
            <dd>{pkg.owner}</dd>
          </div>
        </dl>

        <div className="print-summary">
          <div>
            <span>合计金额</span>
            <strong>{formatCurrency(totalAmount)}</strong>
          </div>
          <div>
            <span>费用条目</span>
            <strong>{expenses.length} 项</strong>
          </div>
        </div>

        <section className="print-section">
          <h2>费用明细</h2>
          <table className="print-table">
            <thead>
              <tr>
                <th>日期</th>
                <th>名称</th>
                <th>类型</th>
                <th>金额</th>
                <th>发票凭证</th>
                <th>状态</th>
              </tr>
            </thead>
            <tbody>
              {expenses.map((item) => (
                <tr key={item.id}>
                  <td>{item.date}</td>
                  <td>{item.name}</td>
                  <td>{item.category}</td>
                  <td className="num">{formatCurrency(item.amount).replace('¥', '')}</td>
                  <td>
                    {item.imageData ? (
                      <img
                        src={item.imageData}
                        alt="发票凭证"
                        className="print-voucher-thumb"
                      />
                    ) : (
                      item.hasInvoice ? '有（无图片）' : '无'
                    )}
                  </td>
                  <td>{itemStatusLabel(item.status)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section className="print-section">
          <h2>分类汇总</h2>
          <table className="print-table">
            <thead>
              <tr>
                <th>类型</th>
                <th>金额</th>
                <th>项数</th>
              </tr>
            </thead>
            <tbody>
              {categories.map((row) => (
                <tr key={row.category}>
                  <td>{row.category}</td>
                  <td className="num">{formatCurrency(row.amount).replace('¥', '')}</td>
                  <td>{row.count}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        {alerts.length > 0 && (
          <section className="print-section">
            <h2>提醒</h2>
            <ul className="print-alerts">
              {alerts.map((alert) => (
                <li key={alert.id}>{alert.message}</li>
              ))}
            </ul>
          </section>
        )}

        <section className="print-section">
          <h2>报销备注</h2>
          <pre className="print-note">{noteText}</pre>
        </section>
      </article>
    </div>
  )
}
