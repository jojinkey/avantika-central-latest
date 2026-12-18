import { staffAreas } from '../data/feeds'
import type { PersonDay } from '../data/feeds'
import { Empty, Table } from './ui'

/** Kitchen and floor, side by side. For more than one day, present, late and absent count shifts. */
export function StaffAreas({ people }: { people: PersonDay[] }) {
  const rows = staffAreas(people)
  if (!rows) return <Empty>Kitchen and floor counts need named attendance: send an HRAttendance tab with each person’s role (date, outlet_id, staff_name, role, clock_in, clock_out, status).</Empty>
  return <Table head={['Team', 'Total staff', 'Present', 'Late', 'Absent']} rows={rows.map((r) => [r.area, r.staff, r.present, r.late, r.absent])} />
}
