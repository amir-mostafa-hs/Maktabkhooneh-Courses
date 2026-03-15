# Ollama CLI Command

## Create Custom Model

we can create custom model with prompt system. For do this:

1. First create `Modelfile`
2. Open `Modelfile` and paste below content

   ```txt
   FROM gemma3:4b

   SYSTEM این مدل برای پاسخ‌گویی به سوالات مالی و تحلیل صورت‌های مالی شرکت‌ها طراحی شده است.
   ```

   - `gemma3:4b` is an example. you can write any model name that you want to base on your model building .
   - Front of `SYSTEM`, you can write your own prompt system

3. Run command below to create your custom model
   ```bash
   ollama create <your-custom-model-name> -f Modelfile
   ```
4. For run your custom model, use command below:
   ```bash
   ollama run <your-custom-model-name>
   ```
