using Microsoft.Extensions.Diagnostics.HealthChecks;

namespace tccReladorioDeCriacao.Models;

public class Imaginario
{
    public int Id { get; set; }

    public int numero { get; set; }
    public string Nome { get; set; } = string.Empty;
    public double Altura { get; set; }
    public int Idade { get; set; }
    public double Ano { get; set; }
    public string Local { get; set; } = string.Empty;
    public string DescricaoLocal { get; set; } = string.Empty;

    public string Descricao { get; set; } = string.Empty;
    public string ContextoHistorico { get; set; } = string.Empty;
    public string DescricaContexto { get; set; } = string.Empty;

    public string PontoFraco { get; set; } = string.Empty;
    public string DescricaoPontoFraco { get; set; } = string.Empty;

    public string Morte { get; set; } = string.Empty;
    public string DescricaoMorte { get; set; } = string.Empty;

    public double Inteligencia { get; set; }
    public double Força { get; set; }
    public double Velocidade { get; set; }
    public double Defesa { get; set; }
    public double Poder { get; set; }
    public string DescricaodosPontosFisicos { get; set; } = string.Empty;

    public double PoderdeAtaque { get; set; }
    public double PoderdeDefesa { get; set; }
    public double PoderdeVelocidade { get; set; }
    public string TipodePoderes { get; set; } = string.Empty;
    public string LimitidosPoderes { get; set; } = string.Empty;
    public double PoderTotal { get; set; }
    public string DescricaodosPoderes { get; set; } = string.Empty;

    public string NomedoCriador { get; set; } = string.Empty;
    public int DatadeCriacao { get; set; }
    public string MundoemQuesePassar { get; set; } = string.Empty;

    public string? Imagem { get; set; }

    public List<ImagemImaginario> Imagens { get; set; } = new List<ImagemImaginario>();
}

