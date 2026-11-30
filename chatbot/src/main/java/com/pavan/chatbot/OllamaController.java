package com.pavan.chatbot;


import org.springframework.ai.chat.client.ChatClient;
import org.springframework.ai.ollama.OllamaChatModel;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/ollama")
@CrossOrigin("*")
public class OllamaController {
//    private OllamaChatModel chatModel;
//    public OllamaController(OllamaChatModel chatModel){
//        this.chatModel=chatModel;
//    }

    private ChatClient chatClient;
    public OllamaController(OllamaChatModel ollamaChatModel) {
        this.chatClient=ChatClient.create(ollamaChatModel);
    }

    @GetMapping("/{message}")
    public ResponseEntity<String> getAnsewer(@PathVariable String message) {
//        String response = chatModel.call(message);
        //return ResponseEntity.status(HttpStatus.OK).body(response);

        String respone=chatClient.prompt(message).call().content();
        return ResponseEntity.status(HttpStatus.OK).body(respone);

    }
}
