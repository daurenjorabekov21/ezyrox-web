
import React from 'react'
import img from "../../assets/img.jpg"
import about_img from "../../assets/about_img.jpg"
import gelik_img from "../../assets/gelik_img.jpg"
import bugatti_img from "../../assets/bugatti_img.jpg"
import nissan_img from "../../assets/nissan_img.jpg"
import mesressades_img from "../../assets/mesressades_img.jpg"
import { Box, Button, Dialog, Stack, Typography } from "@mui/material"
export default function Home() {
    const [opendialog, setopendialog] = React.useState(false)
    return (

        <div className='container' >


            <img className='img' src={img} alt="bmw m5" />
            <h1 className='title'></h1>


            <div className='box_3'>
                <div className='box_2'>
                    <img className='img_2' src={bugatti_img} alt="bmw m5" />
                    <h2>BUGATTI</h2>
                    <h3>Kuchli sport sedani va zamonaviy </h3>

                    <Button variant="contained" sx={{}} onClick={() => setopendialog(true)}>KORISH</Button>
                </div>
                <div className='box_2'>
                    <img className='img_1' src={about_img} alt="bmw m5" />
                    <h2>LAMBORCHINI</h2>
                    <h3>Kuchli sport sedani va zamonaviy </h3>

                    <Button variant="contained" sx={{}} onClick={() => setopendialog(true)}>KORISH</Button>
                </div>
                <div className='box_2'>
                    <img className='img_2' src={gelik_img} alt="bmw m5" />
                    <h2>GELIK</h2>
                    <h3>Kuchli sport sedani va zamonaviy </h3>

                    <Button variant="contained" sx={{}} onClick={() => setopendialog(true)}>KORISH</Button>
                </div>
                <div className='box_2'>
                    <img className='img_7' src={img} alt="bmw m5" />
                    <h2>BMW M5</h2>
                    <h3>Kuchli sport sedani va zamonaviy </h3>

                    <Button variant="contained" sx={{}} onClick={() => setopendialog(true)}>KORISH</Button>
                </div>
                <div className='box_2'>
                    <img className='img_7' src={nissan_img} alt="bmw m5" />
                    <h2>NISSAN</h2>
                    <h3>Kuchli sport sedani va zamonaviy </h3>

                    <Button variant="contained" sx={{}} onClick={() => setopendialog(true)}>KORISH</Button>
                </div>
                <div className='box_2'>
                    <img className='img_7' src={mesressades_img} alt="bmw m5" />
                    <h2>MERSEDES</h2>
                    <h3>Kuchli sport sedani va zamonaviy </h3>

                    <Button variant="contained" sx={{}} onClick={() => setopendialog(true)}>KORISH</Button>
                </div>



                <Dialog open={opendialog} onClose={() => setopendialog(false)} >

                    <Box sx={{ p: "40px" }}>
                        <Stack direction={"row"} sx={{ justifyContent: "space-between", alignItems: "center", mb: "30px" }}>
                            <Typography>
                                MODAL
                            </Typography>
                            <Button onClick={() => setopendialog(false)} sx={{ p: "10px", background: "red", color: "#fff" }}>CHIQISH</Button>
                        </Stack>
                        <Typography variant="subtitle1">
                            <img className='img_3' src={img} alt="bmw m" /> <br /> <br />
                            narxi: $113,000 – $141,000 atrofida <br /> 0–100 km/soat tezlanish: 3.3 soniya  <br /> Dvigatel: 4.4 litrli V8 Twin-Turbo      ..................................................
                            <br /><br />
                            <Button variant="contained">SOTIB OLISH</Button>
                        </Typography>

                    </Box>

                </Dialog>
            </div>
        </div>
    )
}