import dotenv from "dotenv"
dotenv.config() 

import mongoose from "mongoose"
mongoose.connect(process.env.DB!)
.then(()=>{console.log("auth - Data is Running")})
.catch(()=>{console.log("auth - Failed to connect with Database")}) 

import express, { Request, Response } from "express"
import morgan from "morgan"
import path from "path"


const app = express()
const PORT = process.env.PORT || 4000 
app.use(morgan("dev"))

app.listen(PORT,()=>{
	console.log("auth Service is Running on http://localhost:4000/auth")
})
import ffmpeg from "fluent-ffmpeg"

ffmpeg.setFfmpegPath("C:\\ffmpeg\\bin\\ffmpeg.exe")

app.get('/video', (req: Request, res: Response) => {
	try {

		const root = process.cwd()

		const inputPath = path.join(root, "input", "video.mp4")

		const outputPath = path.join(
			root,
			"output",
			`${Date.now()}.mkv`
		)

		const video = ffmpeg(inputPath)

		video
			.format("mkv")
			.save(outputPath)

		video.on('progress', (progress: any) => {
			console.log(
				`Video Converted - ${progress.percent?.toFixed(2)}%`
			)
		})

		video.on('end', () => {
			console.log(`Video Converted Successfully !`)
			res.json({
				message: "Video Converted Successfully !"
			})
		})

		video.on('error', (err) => {
			console.log(`Video Converted Failed !`)
			console.log(err)

			res.status(424).json({
				message: "Error Occured during video conversion !"
			})
		})

		video.run()

	} catch (err) {

		if (err instanceof Error) {
			res.status(500).json({
				message: err.message
			})
		}
	}
})