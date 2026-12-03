import React from 'react'
import MenuIcon from '@mui/icons-material/Menu';
import { Box, Button, Drawer } from '@mui/material';

import { Link } from 'react-router-dom';

export default function Header() {
    const [open, setopen] = React.useState(false)
    return (
        <div className='header'>
            <div className="container">
                <Button onClick={() => setopen(true)} sx={{ color: "#fff" }}>
                    <MenuIcon />
                </Button>
                <Drawer open={open} onClose={() => setopen(false)} >
                    <Box sx={{ py: "40px", px: "30px", width: "300px" }}>
                        <br />
                        <Link to={"/"} onClick={() => setopen(false)} className='link'>HOME</Link> <br />
                        <Link to={"/about"} onClick={() => setopen(false)} className='link'>ABOUT</Link> <br />
                        <Link to={"/contact"} onClick={() => setopen(false)} className='link'>CONTACT</Link> <br />
                        <Link to={"/services"} onClick={() => setopen(false)} className='link'>Services</Link> <br />
                    </Box>
                </Drawer>
            </div>
        </div>
    )
}