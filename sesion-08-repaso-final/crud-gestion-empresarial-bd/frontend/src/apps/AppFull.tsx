import { NOTFOUND } from "dns"
import { Route, Routes } from "react-router-dom"

const AppFull = () => {
  return (
    <div className="min-h-screen bg-gray-100">
        <NavBar />
        <Routes>
            {/*-------- RUTAS PÚBLICAS --------*/}
            <Route path="/" element={<HomePage />} />
            <Route path="/login" element={<LoginPage />}/>
            {/*-------- RUTAS PROTEGIDAS --------*/}
            <Route path="/dashboard" 
            element={
                <ProtectedRoute>
                <DashboardPage />
                </ProtectedRoute> 
            } 
            />
            <Route path="/companies" 
            element={
                <ProtectedRoute>
                <CompaniesPage />
                </ProtectedRoute> 
            } 
            />
            <Route path="/companies/:id" 
            element={
                <ProtectedRoute>
                <CompaniesDetailPage />
                </ProtectedRoute> 
            } 
            />
            {/*<Route path="*" element={<NotFoundPage/>}/>*/}
            <Route path="*" element={<Navigate to="/" />}/>
        </Routes>
    </div>
  )
}

export default AppFull