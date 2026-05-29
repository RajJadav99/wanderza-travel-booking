import React from 'react'
import { useNavigate } from 'react-router-dom'
import { Button } from 'react-bootstrap'

const ErrorPage = () => {

    const navigate = useNavigate()

    const handleClick = () => {
        navigate("/")
    }

    return (
        <>
            <div className="text-center mt-5 pt-5">
                <h1 className="display-1 fw-bold text-danger">404</h1>
                <h2 className="mb-3">Oops! Page Not Found</h2>
                <p className="text-muted mb-4">
                    The page you are looking for might have been removed,
                    had its name changed, or is temporarily unavailable.
                </p>
                <Button variant="outline-primary" size="lg" onClick={handleClick}>
                    Go Back Home
                </Button>
            </div>
        </>
    )
}

export default ErrorPage
