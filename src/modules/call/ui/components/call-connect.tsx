"use client";
import { LoaderIcon } from "lucide-react";
import { useMutation } from "@tanstack/react-query";
import {
    Call,CallingState,StreamCall,StreamVideo,StreamVideoClient
} from "@stream-io/video-react-sdk"
import "@stream-io/video-react-sdk/dist/css/styles.css";
import { useTRPC } from "@/trpc/client";
import { useEffect, useState } from "react";
import { CallUI } from "./call-ui";


/**
 * Bootstraps the Stream Video client and call instance for a meeting.
 * Handles the full connection lifecycle: auth token → client init → call join → cleanup.
 */
interface Props{
    meetingId:string;
    meetingName:string;
    userId:string;
    userName:string;
    userImage:string;
}

export const CallConnect=({
meetingId,
meetingName,
userId,
userImage,
userName
}:Props)=>{
    const trpc=useTRPC()
    const {mutateAsync:generateToken}=useMutation(
        trpc.meetings.generateToken.mutationOptions(),
    )

    // Initialize the Stream Video client with user credentials and token provider
    const [client,setClient]=useState<StreamVideoClient>();
    useEffect(()=>{
        const _client=new StreamVideoClient({
            apiKey:process.env.NEXT_PUBLIC_STREAM_VIDEO_API_KEY!,
            user:{
                id:userId,
                name:userName,
                image:userImage
            },
            tokenProvider:generateToken,
        })
        setClient(_client);

        return ()=>{
            _client.disconnectUser();
            setClient(undefined)
        }
    },[userId,userImage,userName,generateToken])

    // Create the call instance with camera/mic disabled (user enables in lobby)
    const [call,setCall]=useState<Call>();

    useEffect(()=>{
        if(!client) return
        const  _call=client.call("default",meetingId);
        _call.camera.disable();
        _call.microphone.disable();
        setCall(_call);
        return ()=>{
          if(_call.state.callingState !==CallingState.LEFT){
            _call.leave();
            _call.endCall();
            setCall(undefined)
          }  
        }
    },[client,meetingId])

    if(!client || !call){
         return (
        <div className="flex h-screen items-center justify-center bg-radial from-sidebar-accent to-sidebar">
            <LoaderIcon className="size-6 animate-spin text-white"/>
        </div>
    )
    }

    return (
    <StreamVideo client={client}>
                <StreamCall call={call}>
                        <CallUI meetingName={meetingName}/>
                </StreamCall>
    </StreamVideo >
    )
}