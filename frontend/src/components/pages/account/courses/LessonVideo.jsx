import React, { useEffect, useState} from 'react'
import { Link } from 'react-router-dom'
import { API_URL, token } from '../../../common/Config';
import toast from 'react-hot-toast';
import { FilePond, registerPlugin } from 'react-filepond'
import 'filepond/dist/filepond.min.css'
import FilePondPluginImageExifOrientation from 'filepond-plugin-image-exif-orientation'
import FilePondPluginImagePreview from 'filepond-plugin-image-preview'
import FilePondPluginFileValidateType from 'filepond-plugin-file-validate-type';
import 'filepond-plugin-image-preview/dist/filepond-plugin-image-preview.css'
import ReactPlayer from 'react-player'
registerPlugin(FilePondPluginImageExifOrientation, FilePondPluginImagePreview,FilePondPluginFileValidateType)


const LessonVideo = ({lesson}) => {
    const [files, setFiles] = useState([]);
    const [videoUrl, setVideoUrl] = useState();
    console.log("videoUrl:", videoUrl);
    useEffect(() => {
        if(lesson && lesson.video_url){
            setVideoUrl(lesson.video_url);
        }
    }, [lesson]);

  return (
     <>
     <div className='card shadow-lg border-0 '>
        <div className='card-body p-4'>
            <div className='d-flex'>
                <h4>Lesson Video</h4>
            </div>
            <FilePond
                acceptedFileTypes={['video/mp4']}
                credits={false} 
                files={files}
                onupdatefiles={setFiles}
                allowMultiple={false}
                maxFiles={1}
                server={{
                    process: {
                        url: `${API_URL}/save-lesson-video/${lesson.id}`,
                        method: 'POST',
                        headers: {
                            'Authorization': `Bearer ${token}` 
                        },
                        onload: (response) => {
                            response = JSON.parse(response);
                            toast.success(response.message);
                            setVideoUrl(response.data.video_url);
                            setFiles([]);
                             
                        },
                        onerror: () => {
                            console.log("error caused while uploading video");
                            toast.error("Failed to upload video");
                        },
                    },
                }}
                name="video"
                labelIdle='Drag & Drop your files or <span class="filepond--label-action">Browse</span>'
            />
           {
            videoUrl && ( <ReactPlayer  src={videoUrl}
             controls={true} width="100%" height="300px"  /> )
           }
        </div>
     </div>
     </>
  )
}

export default LessonVideo