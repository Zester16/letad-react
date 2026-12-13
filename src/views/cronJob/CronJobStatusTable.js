import { React, useEffect, useState } from "react"
import { getLatestCronJobStatus } from "../../services/connectCronJobService"
import useAuth from "../../hooks/useAuthHook"
function CronJobStatusTable() {

	const [isloading, setIsLoading] = useState(false)
	const [cronjobList, setCronjobList] = useState([])
	const { jwt } = useAuth()
	useEffect(() => {
		async function setInit() {

			const result = await getLatestCronJobStatus(jwt)
			setCronjobList(result)
		}
		setInit()
	}, [])

	return (<div>
		<table className="g-div-card">
			<tr>
				<th>Job Name</th>
				<th>Status </th>
				<th>Date Ran</th>

			</tr>
			{cronjobList.map(log => <tr><td>{log.cronJobName}</td><td>{log.status}</td><td>{log.dateRan}</td></tr>)}
		</table>
	</div>)
}



export default CronJobStatusTable