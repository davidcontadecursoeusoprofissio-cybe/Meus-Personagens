




using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.RazorPages;
using Microsoft.AspNetCore.Hosting;
using tccReladorioDeCriacao.Models;
using tccReladorioDeCriacao.Data;

public class CadastroModel : PageModel
{
    private readonly DiariodeCriacao _diario;
    private readonly IWebHostEnvironment _environment;

    public CadastroModel(
        DiariodeCriacao diario,
        IWebHostEnvironment environment)
    {
        _diario = diario;
        _environment = environment;
    }

    [BindProperty]
    public Imaginario Imaginario { get; set; } = new();

    [BindProperty]
    public IFormFile? ImagemPrincipal { get; set; }

    [BindProperty]
    public List<IFormFile> Arquivos { get; set; } = new();

    public void OnGet()
    {
    }

    public async Task<IActionResult> OnPostAsync()
    {
        if (string.IsNullOrWhiteSpace(Imaginario.Nome))
        {
            ModelState.AddModelError(
                "Imaginario.Nome",
                "O nome é obrigatório."
            );

            return Page();
        }

        string pasta = Path.Combine(
            _environment.ContentRootPath,
            "wwwroot",
            "imagens"
        );

        Directory.CreateDirectory(pasta);

        if (ImagemPrincipal != null && ImagemPrincipal.Length > 0)
        {
            string extensao = Path.GetExtension(
                ImagemPrincipal.FileName
            ).ToLowerInvariant();

            if (!ExtensaoValida(extensao))
            {
                ModelState.AddModelError(
                    "ImagemPrincipal",
                    "Formato de imagem inválido."
                );

                return Page();
            }

            string nomeArquivo = Guid.NewGuid().ToString() + extensao;

            string caminho = Path.Combine(pasta, nomeArquivo);

            using (var stream = new FileStream(caminho, FileMode.Create))
            {
                await ImagemPrincipal.CopyToAsync(stream);
            }

            Imaginario.Imagem = "/imagens/" + nomeArquivo;
        }

        _diario.Adicionar(Imaginario);

        foreach (var arquivo in Arquivos)
        {
            if (arquivo != null && arquivo.Length > 0)
            {
                string extensao = Path.GetExtension(
                    arquivo.FileName
                ).ToLowerInvariant();

                if (!ExtensaoValida(extensao))
                {
                    continue;
                }

                string nomeArquivo = Guid.NewGuid().ToString() + extensao;

                string caminho = Path.Combine(pasta, nomeArquivo);

                using (var stream = new FileStream(caminho, FileMode.Create))
                {
                    await arquivo.CopyToAsync(stream);
                }

                string caminhoBanco = "/imagens/" + nomeArquivo;

                _diario.AdicionarImagem(
                    Imaginario.Id,
                    caminhoBanco
                );
            }
        }

        return RedirectToPage("/Index");
    }

    private bool ExtensaoValida(string extensao)
    {
        string[] extensoesPermitidas =
        {
            ".jpg",
            ".jpeg",
            ".png",
            ".gif",
            ".webp"
        };

        return extensoesPermitidas.Contains(extensao);
    }
}






