import React, { useEffect, useState } from 'react'
import GitHubProfile from './GithubProfile';

const Githubfetcher = () => {

    const [isLoading, setIsLoading] = useState(false);
    const [data, setData] = useState(null);

    useEffect(() => {
        const fetchGithubData = async() => {
            try {
                setIsLoading(true);
            const response = await fetch("https://api.github.com/users/ninadshirsat");
            const data = await response.json()
            console.log(data)
            setData(data);
            } catch (error) {
                console.log(error)
            } finally {
                setIsLoading(false)
            }
        }

        fetchGithubData();
    },[])


  return (
    <GitHubProfile data={data} isLoading={isLoading}/>
  )
}

export default Githubfetcher