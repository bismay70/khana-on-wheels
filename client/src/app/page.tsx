import { auth } from '@/auth'
import AdminDashboard from '@/components/AdminDashboard'
import DeliveryBoy from '@/components/DeliveryBoy'
import EditRoleMobile from '@/components/EditRoleMobile'
import Footer from '@/components/Footer'
import GeoUpdater from '@/components/GeoUpdater'
import Nav from '@/components/Nav'
import PublicNav from '@/components/PublicNav'
import UserDashboard from '@/components/UserDashboard'
import connectDb from '@/lib/db'
import Grocery, { IGrocery } from '@/models/grocery.model'
import User from '@/models/user.model'

async function Home(props: {
  searchParams: Promise<{ q: string }>
}) {
  const searchParams = await props.searchParams
  const session = await auth()

  // ── No session → show public landing page (no redirect) ──────────────────
  if (!session) {
    return (
      <>
        <PublicNav />
        <UserDashboard groceryList={[]} />
        <Footer />
      </>
    )
  }

  // ── Authenticated ─────────────────────────────────────────────────────────
  await connectDb()
  const user = await User.findById(session.user?.id)

  // User record missing (edge case — token exists but DB row gone)
  if (!user) {
    return (
      <>
        <PublicNav />
        <UserDashboard groceryList={[]} />
        <Footer />
      </>
    )
  }

  // Profile incomplete → ask for mobile + role
  const inComplete = !user.mobile || !user.role || (!user.mobile && user.role === 'user')
  if (inComplete) {
    return <EditRoleMobile />
  }

  const plainUser = JSON.parse(JSON.stringify(user))

  let groceryList: IGrocery[] = []
  if (user.role === 'user') {
    if (searchParams.q) {
      groceryList = await Grocery.find({
        $or: [
          { name:     { $regex: searchParams.q, $options: 'i' } },
          { category: { $regex: searchParams.q, $options: 'i' } },
        ],
      })
    } else {
      groceryList = await Grocery.find({})
    }
  }

  return (
    <>
      <Nav user={plainUser} />
      <GeoUpdater userId={plainUser._id} />
      {user.role === 'user' ? (
        <UserDashboard groceryList={groceryList} />
      ) : user.role === 'admin' ? (
        <AdminDashboard />
      ) : (
        <DeliveryBoy />
      )}
      <Footer />
    </>
  )
}

export default Home
