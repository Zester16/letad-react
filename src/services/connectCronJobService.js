import axios from "axios"
const baseURL = require("../url/baseUrl").baseUrl

/**
 * gets latest run cronjobs
 * @param {*} jwt 
 * @returns 
 */
export async function getLatestCronJobStatus(jwt) {
	const data = await axios.get(`${baseURL}/cronjob`, {
		headers: {
			"Content-Type": "application/x-www-form-urlencoded",
			"x-access-token": jwt
		}

	})

	return data.data.data
}